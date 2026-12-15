import { expect, test } from '@playwright/test';
test('Owner manages additional locations on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const registration = await page.request.post('/api/v1/auth/register', {
    data: {
      email: 'branch.' + Date.now() + '@example.test',
      companyName: 'Salon',
      ownerName: 'Владелец',
      password: 'BranchesPassword123!',
      termsAccepted: true,
    },
  });
  expect(registration.status()).toBe(201);
  await page.goto('/dashboard/settings');
  const panel = page.locator('#branches');
  const click = (name: string) => panel.getByRole('button', { name, exact: true }).click();
  await click('Добавить филиал');
  await panel.getByLabel('Название филиала').fill('Южный');
  await panel.getByLabel('Адрес филиала').fill('Бишкек, пр. Чуй, 20');
  await click('Сохранить филиал');
  await expect(panel.getByText('Южный')).toBeVisible();
  await page.reload();
  await click('Изменить');
  await panel.getByLabel('Название филиала').fill('Юго-запад');
  await click('Сохранить филиал');
  await expect(panel.getByText('Юго-запад')).toBeVisible();
  await click('В архив');
  await click('Подтвердить архивирование');
  await expect(panel.getByText('Юго-запад')).toHaveCount(0);
  await expect(panel.getByText('Основной', { exact: true })).toBeVisible();
});
