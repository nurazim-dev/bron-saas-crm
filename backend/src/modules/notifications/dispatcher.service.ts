import {
  type Locale,
  NotificationChannel,
  OutboxStatus,
  Prisma,
} from '../../generated/prisma/client.js';
import { now as clockNow } from '../../lib/clock.js';
import { addMinutesUtc } from '../../lib/datetime.js';
import { logger } from '../../lib/logger.js';
import { prisma } from '../../lib/prisma.js';
import { getProviderRegistry, type ProviderRegistry } from '../../lib/registry.js';
import type { DbClient } from '../availability/availability.service.js';
import { classifyProviderError, maskEmail, maskPhone } from './errors.js';
import { renderNotificationTemplate } from './templates/index.js';

export const RETRY_BACKOFF_MINUTES = [1, 5, 30, 120, 720] as const;
const DEFAULT_BATCH_SIZE = 20;

export interface ClaimedOutboxMessage {
  id: string;
  companyId: string | null;
  channel: NotificationChannel;
  kind: string;
  recipient: string;
  toUserId: string | null;
  appointmentId: string | null;
  locale: Locale;
  payload: unknown;
  dedupeKey: string;
  attempts: number;
  maxAttempts: number;
  scheduledFor: Date;
}

export type OutboxRecheckResult = { skip: false } | { skip: true; reason: string };

export type OutboxRecheckHook = (
  db: DbClient,
  message: ClaimedOutboxMessage,
  currentNow: Date,
) => Promise<OutboxRecheckResult>;

const recheckHooks = new Map<string, OutboxRecheckHook>();

export function registerOutboxRecheckHook(kind: string, hook: OutboxRecheckHook): void {
  recheckHooks.set(kind, hook);
}

export function clearOutboxRecheckHook(kind: string): void {
  recheckHooks.delete(kind);
}

export interface DispatcherRunSummary {
  claimed: number;
  sent: number;
  skipped: number;
  retried: number;
  failed: number;
}

export interface DispatcherDeps {
  db?: typeof prisma;
  registry?: ProviderRegistry;
  batchSize?: number;
}

function maskRecipientForLog(channel: NotificationChannel, recipient: string): string {
  if (channel === NotificationChannel.EMAIL) {
    return maskEmail(recipient);
  }
  if (channel === NotificationChannel.SMS || channel === NotificationChannel.WHATSAPP) {
    return maskPhone(recipient);
  }
  return `tg:***${recipient.slice(-4)}`;
}

async function claimDueMessages(
  db: typeof prisma,
  currentNow: Date,
): Promise<ClaimedOutboxMessage[]> {
  return db.$transaction(async (tx) => {
    const claimed = await tx.$queryRaw<ClaimedOutboxMessage[]>(Prisma.sql`
      WITH due AS (
        SELECT "id"
        FROM "OutboxMessage"
        WHERE "status" = 'PENDING'::"OutboxStatus"
          AND "scheduledFor" <= ${currentNow}
        ORDER BY "scheduledFor" ASC, "createdAt" ASC, "id" ASC
        LIMIT 1
        FOR UPDATE SKIP LOCKED
      )
      UPDATE "OutboxMessage" AS m
      SET
        "status" = 'PROCESSING'::"OutboxStatus",
        "lockedAt" = ${currentNow},
        "updatedAt" = ${currentNow}
      FROM due
      WHERE m."id" = due."id"
      RETURNING
        m."id",
        m."companyId",
        m."channel",
        m."kind",
        m."recipient",
        m."toUserId",
        m."appointmentId",
        m."locale",
        m."payload",
        m."dedupeKey",
        m."attempts",
        m."maxAttempts",
        m."scheduledFor"
    `);

    return claimed;
  });
}

async function deliverMessage(
  msg: ClaimedOutboxMessage,
  registry: ProviderRegistry,
): Promise<void> {
  const payloadObj =
    typeof msg.payload === 'object' && msg.payload !== null && !Array.isArray(msg.payload)
      ? (msg.payload as Record<string, unknown>)
      : {};

  const rendered = renderNotificationTemplate(msg.kind, msg.locale, payloadObj);

  switch (msg.channel) {
    case NotificationChannel.EMAIL:
      await registry.email.send({
        to: msg.recipient,
        subject: rendered.subject,
        text: rendered.text,
        html: rendered.html,
      });
      return;
    case NotificationChannel.TELEGRAM: {
      const replyMarkup =
        typeof payloadObj.replyMarkup === 'object' &&
        payloadObj.replyMarkup !== null &&
        !Array.isArray(payloadObj.replyMarkup)
          ? (payloadObj.replyMarkup as {
              inline_keyboard: Array<Array<{ text: string; callback_data?: string; url?: string }>>;
            })
          : undefined;
      const customTelegramHtml =
        typeof payloadObj.telegramHtml === 'string' && payloadObj.telegramHtml.trim().length > 0
          ? payloadObj.telegramHtml
          : rendered.telegramHtml;
      await registry.telegram.send({
        chatId: msg.recipient,
        html: customTelegramHtml,
        replyMarkup,
      });
      return;
    }
    case NotificationChannel.SMS:
      await registry.clientMessage.send({
        channel: 'SMS',
        to: msg.recipient,
        text: rendered.text,
      });
      return;
    case NotificationChannel.WHATSAPP:
      await registry.clientMessage.send({
        channel: 'WHATSAPP',
        to: msg.recipient,
        text: rendered.text,
      });
      return;
  }
}

export async function runOutboxDispatcherOnce(
  deps: DispatcherDeps = {},
  currentNow: Date = clockNow(),
): Promise<DispatcherRunSummary> {
  const db = deps.db ?? prisma;
  const registry = deps.registry ?? getProviderRegistry();
  const batchSize = deps.batchSize ?? DEFAULT_BATCH_SIZE;

  const summary: DispatcherRunSummary = {
    claimed: 0,
    sent: 0,
    skipped: 0,
    retried: 0,
    failed: 0,
  };

  // A crashed worker may already have submitted to the provider. Quarantine for
  // manual reconciliation instead of silently resending an ambiguous delivery.
  await db.outboxMessage.updateMany({
    where: { status: OutboxStatus.PROCESSING, lockedAt: { lte: addMinutesUtc(currentNow, -15) } },
    data: {
      status: OutboxStatus.FAILED,
      lastError: 'DELIVERY_UNKNOWN',
      lockedAt: null,
      updatedAt: currentNow,
    },
  });
  for (let i = 0; i < batchSize; i++) {
    const [msg] = await claimDueMessages(db, currentNow);
    if (!msg) break;
    summary.claimed++;
    const finish = async (
      data: Prisma.OutboxMessageUpdateManyMutationInput,
      outcome: Exclude<keyof DispatcherRunSummary, 'claimed'>,
    ) => {
      const changed = await db.outboxMessage.updateMany({
        where: {
          id: msg.id,
          companyId: msg.companyId,
          status: OutboxStatus.PROCESSING,
          lockedAt: currentNow,
          attempts: msg.attempts,
        },
        data: { ...data, updatedAt: currentNow, lockedAt: null },
      });
      if (changed.count) summary[outcome]++;
    };
    const attempts = msg.attempts + 1;
    let skipReason: string | undefined;
    try {
      const hook = recheckHooks.get(msg.kind);
      if (hook) {
        const result = await hook(db, msg, currentNow);
        if (result.skip) skipReason = result.reason;
      }
      if (
        (msg.channel === 'WHATSAPP' || msg.channel === 'SMS') &&
        !registry.clientMessage.isConfigured
      ) {
        skipReason ??= 'PROVIDER_NOT_CONFIGURED';
      }
      if (skipReason === undefined) await deliverMessage(msg, registry);
    } catch (err) {
      const { isPermanent, sanitizedMessage } = classifyProviderError(err);
      const exhausted = isPermanent || attempts >= msg.maxAttempts;
      const minutes = RETRY_BACKOFF_MINUTES[attempts - 1] ?? 720;
      await finish(
        {
          status: exhausted ? OutboxStatus.FAILED : OutboxStatus.PENDING,
          attempts,
          lastError: sanitizedMessage,
          ...(!exhausted ? { scheduledFor: addMinutesUtc(currentNow, minutes) } : {}),
        },
        exhausted ? 'failed' : 'retried',
      );
      logger.warn(
        {
          outboxId: msg.id,
          kind: msg.kind,
          channel: msg.channel,
          recipient: maskRecipientForLog(msg.channel, msg.recipient),
          attempts,
          isPermanent,
          exhausted,
        },
        'Outbox delivery failed',
      );
      continue;
    }
    // A database failure after provider acceptance must not become a provider retry.
    if (skipReason !== undefined)
      await finish({ status: OutboxStatus.SKIPPED, lastError: skipReason }, 'skipped');
    else
      await finish(
        { status: OutboxStatus.SENT, attempts, sentAt: currentNow, lastError: null },
        'sent',
      );
  }
  return summary;
}
