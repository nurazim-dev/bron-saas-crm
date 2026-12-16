import { expect, test } from '@playwright/test';
test('public pricing carries the selected plan to signup and recovers from a service error', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.route('**/api/v1/public/platform', (route) =>
    route.fulfill({ status: 503, json: {} }),
  );
  await page.goto('/#pricing');
  await expect(page.getByText('Не удалось загрузить тарифы.')).toBeVisible();
  await page.unroute('**/api/v1/public/platform');
  await page.getByRole('button', { name: 'Повторить' }).click();
  const catalog = await page.request.get('/api/v1/public/platform');
  expect(catalog.status()).toBe(200);
  const { data } = (await catalog.json()) as {
    data: { plans: { id: string; name: string }[]; trialDays: number };
  };
  const plan = data.plans.at(-1);
  if (!plan) throw Error('Expected a public plan');
  await expect(page.getByText('Пробный период при регистрации', { exact: false })).toContainText(
    String(data.trialDays),
  );
  await page.locator('#pricing a').filter({ hasText: 'Попробовать бесплатно' }).last().click();
  await expect(page).toHaveURL(new RegExp('/register\\?plan=' + plan.id + '$'));
  await expect(page.getByRole('status').filter({ hasText: 'Вы выбрали' })).toContainText(plan.name);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await page.locator('#reg-company-name').fill('Проверка выбора тарифа');
  await page.locator('#reg-owner-name').fill('Алина');
  await page.locator('#reg-email').fill('pricing.' + Date.now() + '@example.test');
  await page.locator('#reg-password').fill('PricingExample123!');
  await page.locator('#reg-terms').check();
  const registered = page.waitForResponse(
    (r) => r.url().endsWith('/api/v1/auth/register') && r.request().method() === 'POST',
  );
  await page.locator('form button[type=submit]').click();
  expect((await registered).status()).toBe(201);
  await expect(page).toHaveURL(/dashboard\/onboarding/);
});
