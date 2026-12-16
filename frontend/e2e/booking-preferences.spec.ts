import { expect, test } from '@playwright/test';

test('public booking preserves theme and translates an existing availability error', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.goto('/b/demo-barbershop');
  await page.getByRole('button', { name: 'Переключить тему' }).click();
  await expect(page.locator('html')).toHaveClass(/\bdark\b/);
  await page.getByRole('button', { name: 'Кыр', exact: true }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ky');
  await expect(page.locator('html')).toHaveClass(/\bdark\b/);

  const availability = '**/availability?*';
  let requests = 0;
  await page.route(availability, (route) => {
    requests += 1;
    return route.fulfill({ status: 503, json: { error: { code: 'INTERNAL_ERROR' } } });
  });
  await page
    .getByRole('button', { name: /Стрижка/i })
    .first()
    .click();
  await page
    .getByRole('button', { name: /Каалаган бош чебер/i })
    .first()
    .click();
  const alert = page.getByRole('alert').filter({ hasText: 'Сурам аткарылган жок' });
  await expect(alert).toBeVisible();
  await page.getByRole('button', { name: 'Eng', exact: true }).click();
  await expect(
    page.getByText('Request failed. Please check your connection and try again.'),
  ).toBeVisible();
  expect(requests).toBe(1);
  await page.unroute(availability);
  const response = page.waitForResponse((result) => result.url().includes('/availability?'));
  await page.getByRole('button', { name: 'Retry', exact: true }).click();
  expect((await response).status()).toBe(200);
  await expect(page.getByRole('button', { name: 'Retry', exact: true })).toHaveCount(0);
});
