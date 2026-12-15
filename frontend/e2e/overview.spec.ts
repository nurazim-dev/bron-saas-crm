import { expect, test } from '@playwright/test';

test('owner can retry a failed overview and filter a local day on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const reg = await page.request.post('/api/v1/auth/register', {
    data: {
      companyName: 'Сводка за день',
      businessType: 'BEAUTY_SALON',
      ownerName: 'Алина',
      email: `overview.${Date.now()}@example.test`,
      password: 'SamplePassword123!',
      termsAccepted: true,
    },
  });
  expect(reg.status()).toBe(201);
  await page.route('**/appointments/overview', (route) =>
    route.fulfill({
      status: 503,
      json: { error: { code: 'UNAVAILABLE', message: 'Unavailable' } },
    }),
  );
  await page.goto('/dashboard');
  await expect(page.getByText(/Не удалось загрузить сводку/)).toBeVisible();
  await expect(page.getByText('Стоимость визитов')).toHaveCount(0);
  await page.unroute('**/appointments/overview');
  await page.getByRole('button', { name: 'Повторить', exact: true }).click();
  await expect(page.getByText('Стоимость визитов')).toBeVisible();
  const input = page.getByLabel('Сводка за', { exact: true });
  const today = await input.inputValue();
  const response = page.waitForResponse((r) =>
    r.url().includes('/appointments/overview?date=2025-01-02'),
  );
  await input.fill('2025-01-02');
  expect((await response).status()).toBe(200);
  await expect(page.getByText(/Оплаты за вычетом возвратов/)).toBeVisible();
  await expect(input).toHaveValue('2025-01-02');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await page.getByRole('button', { name: 'Сегодня', exact: true }).click();
  await expect(input).toHaveValue(today);
});
