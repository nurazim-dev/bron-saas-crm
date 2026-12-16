import { expect, test } from '@playwright/test';

for (const width of [360, 390, 768]) {
  test('long plan name and signup at ' + width + 'px', async ({ page }) => {
    const name = 'Парикмахерская'.repeat(7);
    await page.setViewportSize({ width, height: 820 });
    await page.route('**/api/v1/public/platform', (route) =>
      route.fulfill({
        json: {
          data: {
            registrationOpen: true,
            trialDays: 7,
            announcement: { enabled: false, text: '' },
            plans: [
              { id: 'test-plan', name, description: name, priceMonthly: '1500.00', maxStaff: 5 },
            ],
          },
        },
      }),
    );
    await page.goto('/');
    await expect(
      page.getByRole('navigation', { name: 'Основная навигация' }).getByText('Войти'),
    ).toBeInViewport();
    await expect(page.locator('#pricing').getByText(name, { exact: true }).first()).toBeVisible();
    const pageWidth = () => page.evaluate(() => document.documentElement.scrollWidth);
    await expect.poll(pageWidth).toBe(width);
    await page.locator('#pricing a').click();
    await expect(page.getByRole('status').filter({ hasText: name })).toBeVisible();
    await page.locator('#reg-company-name').fill(name);
    await expect.poll(pageWidth).toBe(width);
  });
}
