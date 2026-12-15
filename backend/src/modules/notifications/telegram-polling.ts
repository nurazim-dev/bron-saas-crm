import { setTimeout as delay } from 'node:timers/promises';
import { z } from 'zod';
import { env } from '../../config/env.js';
import { logger } from '../../lib/logger.js';
import { processTelegramUpdate } from './telegram-link.service.js';

import { telegramUpdateSchema, isPrivateUpdate } from './telegram-contract.js';
const updatesSchema = z.object({ ok: z.literal(true), result: z.array(telegramUpdateSchema) });

/** Run in the API process only, independently of the notification worker. */
export function startTelegramPolling(): { stop(): Promise<void> } | null {
  if (env.TELEGRAM_MODE !== 'polling') return null;
  if (!env.TELEGRAM_BOT_TOKEN.trim()) {
    logger.error('Telegram polling requires TELEGRAM_BOT_TOKEN');
    return null;
  }

  const controller = new AbortController();
  const { signal } = controller;
  let offset = 0;

  async function run(): Promise<void> {
    while (!signal.aborted) {
      try {
        const response = await fetch(
          `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/getUpdates`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              offset,
              timeout: 25,
              allowed_updates: ['message', 'callback_query'],
            }),
            signal: AbortSignal.any([signal, AbortSignal.timeout(35_000)]),
          },
        );
        if (!response.ok) {
          // Never log fetch errors or response bodies: they can contain the bot token.
          logger.warn({ status: response.status }, 'Telegram polling request rejected');
          throw new Error('Telegram polling request rejected');
        }
        const updates = updatesSchema.parse(await response.json());
        for (const update of updates.result) {
          if (signal.aborted) return;
          // Staff and client notifications may only be linked to a private conversation.
          if (isPrivateUpdate(update)) {
            await processTelegramUpdate(update);
          }
          // Acknowledge only after processing; failed updates are retried.
          offset = update.update_id + 1;
        }
      } catch {
        if (signal.aborted) return;
        logger.warn('Telegram polling failed; retrying in 5 seconds');
        await delay(5000, undefined, { signal }).catch(() => undefined);
      }
    }
  }

  const running = run();
  logger.info('Telegram polling started');
  return {
    async stop() {
      controller.abort();
      await running;
      logger.info('Telegram polling stopped');
    },
  };
}
