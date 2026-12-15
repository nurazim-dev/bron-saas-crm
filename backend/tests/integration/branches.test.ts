import request from 'supertest';
import { expect, it } from 'vitest';
import { createApp } from '../../src/app.js';
import { prisma } from '../../src/lib/prisma.js';
import { registerOwnerAndCompany } from '../../src/modules/auth/auth.service.js';
import { truncateAllTables } from '../helpers/db.js';

it('syncs primary branches, isolates and audits additional addresses', async () => {
  await truncateAllTables();
  const register = (email: string) =>
    registerOwnerAndCompany({
      email,
      ownerName: 'Owner',
      companyName: 'Salon',
      businessType: 'BEAUTY_SALON',
      password: 'BranchPassword123!',
      termsAccepted: true,
    });
  const a = await register('alpha@example.test'),
    b = await register('beta@example.test');
  const app = request(createApp()),
    url = '/api/v1/company/branches';
  const auth = { Authorization: 'Bearer ' + a.accessToken },
    foreign = { Authorization: 'Bearer ' + b.accessToken };
  await app.patch('/api/v1/company').set(auth).send({ address: 'Бишкек' }).expect(200);
  const primary = await prisma.branch.findFirstOrThrow({
    where: { companyId: a.company.id, isPrimary: true },
  });
  expect(primary.address).toBe('Бишкек');
  await app
    .delete(url + '/' + primary.id)
    .set(auth)
    .expect(404);
  const input = { name: 'Центр', address: 'Чуй 100', phone: null, timezone: 'Asia/Bishkek' };
  await app
    .post(url)
    .set(auth)
    .send({ ...input, companyId: b.company.id })
    .expect(400);
  await app.post(url).set(auth).send(input).expect(201);
  await app.post(url).set(auth).send(input).expect(409);
  const row = await prisma.branch.findFirstOrThrow({
    where: { companyId: a.company.id, isPrimary: false },
  });
  const path = url + '/' + row.id;
  await app.put(path).set(foreign).send(input).expect(404);
  await app.delete(path).set(foreign).expect(404);
  await app
    .put(path)
    .set(auth)
    .send({ ...input, name: 'Запад' })
    .expect(200);
  await app.delete(path).set(auth).expect(204);
  await app.delete(path).set(auth).expect(404);
  const res = await app.get(url).set(auth).expect(200);
  expect(res.body).toEqual({ data: [expect.objectContaining({ id: primary.id })] });
  expect(
    await prisma.auditLog.count({ where: { companyId: a.company.id, entityId: row.id } }),
  ).toBe(3);
});
