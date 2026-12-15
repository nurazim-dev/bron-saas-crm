import { z } from 'zod';
import { env } from '../../config/env.js';

const message = z.object({
  message_id: z.int().optional(),
  text: z.string().optional(),
  chat: z.object({ id: z.int(), type: z.string() }),
});
export const telegramUpdateSchema = z
  .object({
    update_id: z.int().nonnegative(),
    message: message.optional(),
    callback_query: z
      .object({ id: z.string().min(1), data: z.string().optional(), message: message.optional() })
      .optional(),
  })
  .refine((value) => !(value.message && value.callback_query), 'Ambiguous Telegram update');
export type TelegramUpdate = z.infer<typeof telegramUpdateSchema>;

export function isPrivateUpdate(update: TelegramUpdate) {
  const source = update.callback_query ? update.callback_query.message : update.message;
  return source?.chat.type === 'private';
}

export function telegramStartLink(payload: string): string | null {
  const name = env.TELEGRAM_BOT_USERNAME.trim().replace(/^@/, '');
  if (!/^[a-z][a-z0-9_]{1,28}bot$/i.test(name)) return null;
  return `https://t.me/${name}?start=${encodeURIComponent(payload)}`;
}
