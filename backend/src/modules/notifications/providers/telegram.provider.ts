import { z } from 'zod';
import { env } from '../../../config/env.js';
import { ProviderDeliveryError } from '../errors.js';
import type { TelegramProvider, TelegramSendParams } from './types.js';

export function escapeTelegramHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const telegramResult = z.object({
  ok: z.literal(true),
  result: z.object({ message_id: z.number().int(), chat: z.object({ id: z.number().int() }) }),
});
const telegramError = z.object({ ok: z.literal(false), error_code: z.number().int() });

export class HttpTelegramProvider implements TelegramProvider {
  async send(params: TelegramSendParams): Promise<void> {
    if (env.TELEGRAM_MODE === 'off' || env.TELEGRAM_BOT_TOKEN.trim().length === 0) {
      throw new ProviderDeliveryError(
        'Telegram bot token is not configured',
        true,
        'TELEGRAM_NOT_CONFIGURED',
      );
    }

    const url = `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      signal: AbortSignal.timeout(15000),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: params.chatId,
        text: params.html,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
        ...(params.replyMarkup ? { reply_markup: params.replyMarkup } : {}),
      }),
    });

    const body: unknown = await response.json().catch(() => null);
    const accepted = telegramResult.safeParse(body);
    if (response.ok && accepted.success && String(accepted.data.result.chat.id) === params.chatId)
      return;
    const rejected = telegramError.safeParse(body);
    const code = rejected.success ? rejected.data.error_code : response.status;
    if (response.ok && !rejected.success)
      throw new ProviderDeliveryError(
        'Telegram delivery requires reconciliation',
        true,
        'DELIVERY_UNKNOWN',
      );
    throw new ProviderDeliveryError(
      'Telegram API returned ' + String(code),
      [400, 401, 403, 404].includes(code),
      'TG_' + String(code),
    );
  }
}
