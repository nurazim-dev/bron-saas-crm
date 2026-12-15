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
  const created = await page.request.post('/api/v1/services', {
    headers: { Authorization: 'Bearer ' + (await registration.json()).data.accessToken },
    data: { name: 'Укладка', price: 500, durationMin: 30 },
  });
  expect(created.status()).toBe(201);
  const { user, accessToken } = (await registration.json()).data;
  const headers = { Authorization: 'Bearer ' + accessToken };
  const path = '/api/v1/staff/' + user.id;
  expect(
    (
      await page.request.put(path + '/services', {
        headers,
        data: { serviceIds: [(await created.json()).data.id] },
      })
    ).status(),
  ).toBe(200);
  expect(
    (
      await page.request.put(path + '/working-hours', {
        headers,
        data: { days: [{ dayOfWeek: 1, startTime: '10:00', endTime: '11:00' }] },
      })
    ).status(),
  ).toBe(200);
  await page.goto('/dashboard/settings');
  const panel = page.locator('#branches');
  const click = (name: string) => panel.getByRole('button', { name, exact: true }).click();
  await click('Добавить филиал');
  await panel.getByLabel('Название филиала').fill('Южный');
  await panel.getByLabel('Адрес филиала').fill('Бишкек, пр. Чуй, 20');
  await click('Сохранить филиал');
  await expect(panel.getByText('Южный')).toBeVisible();
  await click('Сотрудники · 0');
  await page.route(
    '**/company/branches/*/staff',
    (route) =>
      route.fulfill({
        status: 503,
        json: { error: { code: 'UNAVAILABLE', message: 'Временно недоступно' } },
      }),
    { times: 1 },
  );
  await panel.getByRole('checkbox', { name: 'Владелец' }).click();
  await expect(panel.getByRole('alert')).toBeVisible();
  await expect(panel.getByRole('checkbox', { name: 'Владелец' })).not.toBeChecked();
  await panel.getByRole('checkbox', { name: 'Владелец' }).check();
  await expect(panel.getByRole('button', { name: 'Сотрудники · 1' })).toBeVisible();
  await click('Услуги · 0');
  await panel.getByRole('checkbox', { name: 'Укладка' }).check();
  await expect(panel.getByRole('button', { name: 'Услуги · 1' })).toBeVisible();
  await click('График · 0');
  await click('Добавить смену');
  await panel.getByLabel('Выходной день').fill('2099-03-08');
  await click('Сохранить график');
  await expect(panel.getByRole('button', { name: 'График · 1' })).toBeVisible();
  await page.reload();
  await click('График · 1');
  await expect(panel.getByLabel('Начало смены 1')).toHaveValue('09:00');
  await expect(panel.getByRole('button', { name: 'Убрать выходной 2099-03-08' })).toBeVisible();
  expect(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await click('Проверить доступность');
  const monday = new Date();
  monday.setUTCDate(monday.getUTCDate() + 8 - monday.getUTCDay() + 7);
  await panel.getByLabel('Дата визита').fill(monday.toISOString().slice(0, 10));
  await click('Показать время');
  await expect(panel.locator('time')).toHaveText(['10:00', '10:30']);
  await click('Услуги · 1');
  await expect(panel.getByRole('checkbox', { name: 'Укладка' })).toBeChecked();
  await click('Сотрудники · 1');
  await expect(panel.getByRole('checkbox', { name: 'Владелец' })).toBeChecked();
  await panel.getByRole('checkbox', { name: 'Владелец' }).uncheck();
  await expect(panel.getByRole('button', { name: 'Сотрудники · 0' })).toBeVisible();
  await click('Изменить');
  await panel.getByLabel('Название филиала').fill('Юго-запад');
  await click('Сохранить филиал');
  await expect(panel.getByText('Юго-запад')).toBeVisible();
  await click('В архив');
  await click('Подтвердить архивирование');
  await expect(panel.getByText('Юго-запад')).toHaveCount(0);
  await expect(panel.getByText('Основной', { exact: true })).toBeVisible();
});
