import { afterEach, expect, it, vi } from 'vitest';
import { env } from '../../src/config/env.js';
import { HttpTelegramProvider } from '../../src/modules/notifications/providers/telegram.provider.js';
const { TELEGRAM_MODE, TELEGRAM_BOT_TOKEN } = env;
afterEach(() => {
  Object.assign(env, { TELEGRAM_MODE, TELEGRAM_BOT_TOKEN });
  vi.unstubAllGlobals();
});
it('requires API acceptance for the intended chat and respects off mode', async () => {
  env.TELEGRAM_MODE = 'off';
  env.TELEGRAM_BOT_TOKEN = 'test-token';
  const fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
  const send = () => new HttpTelegramProvider().send({ chatId: '123', html: 'Test' });
  await expect(send()).rejects.toThrow();
  expect(fetchMock).not.toHaveBeenCalled();
  env.TELEGRAM_MODE = 'webhook';
  for (const body of [
    { ok: false, error_code: 403, description: 'private detail' },
    { ok: true },
    { ok: true, result: { message_id: 5, chat: { id: 99 } } },
  ]) {
    fetchMock.mockResolvedValueOnce(Response.json(body));
    await expect(send()).rejects.toMatchObject({ isPermanent: true });
  }
  fetchMock.mockResolvedValueOnce(
    Response.json({ ok: true, result: { message_id: 5, chat: { id: 123 } } }),
  );
  await expect(send()).resolves.toBeUndefined();
});
