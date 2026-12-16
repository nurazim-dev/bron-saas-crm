import * as auditModule from '../../src/lib/audit.js';
import { deleteStaffForCompany } from '../../src/modules/staff/staff.service.js';
import {
  createServiceFactory,
  createCompanyFactory,
  createUserFactory,
} from '../helpers/factories.js';
import request from 'supertest';
import { expect, it, vi } from 'vitest';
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

it('scopes assignments to active branch and staff, with idempotent retries', async () => {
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
  const a = await register('owner@example.test'),
    b = await register('other@example.test');
  const app = request(createApp()),
    companyId = a.company.id;
  const branch = await prisma.branch.create({
    data: { companyId, name: 'West', timezone: 'Asia/Bishkek' },
  });
  const url = '/api/v1/company/branches/' + branch.id;
  const auth = { Authorization: 'Bearer ' + a.accessToken };
  const send = (userId: string, assigned: boolean) =>
    app
      .put(url + '/staff')
      .set(auth)
      .send({ userId, assigned });
  await send(b.user.id, true).expect(404);
  await expect(
    prisma.branchStaff.create({ data: { companyId, branchId: branch.id, userId: b.user.id } }),
  ).rejects.toMatchObject({ code: 'P2003' });
  await Promise.all([send(a.user.id, true).expect(204), send(a.user.id, true).expect(204)]);
  expect(await prisma.auditLog.count({ where: { companyId, entityId: branch.id } })).toBe(1);
  await send(a.user.id, false).expect(204);
  expect(await prisma.branchStaff.count({ where: { companyId, branchId: branch.id } })).toBe(0);
  await app.delete(url).set(auth).expect(204);
  await send(a.user.id, true).expect(404);
});

it('rolls branch membership back with staff deletion when auditing fails', async () => {
  await truncateAllTables();
  const company = await createCompanyFactory({});
  const companyId = company.id;
  const member = await createUserFactory(companyId, { role: 'MASTER' });
  const branch = await prisma.branch.create({
    data: { companyId, name: 'West', timezone: 'Asia/Bishkek' },
  });
  const link = { companyId, branchId: branch.id, userId: member.id };
  await prisma.branchStaff.create({ data: link });
  const audit = vi.spyOn(auditModule, 'audit').mockRejectedValueOnce(new Error('Audit offline'));
  try {
    await expect(deleteStaffForCompany(companyId, member.id)).rejects.toThrow('Audit offline');
  } finally {
    audit.mockRestore();
  }
  expect(await prisma.branchStaff.count({ where: link })).toBe(1);
  await deleteStaffForCompany(companyId, member.id);
  expect(await prisma.branchStaff.count({ where: link })).toBe(0);
});

it('rejects foreign or inactive services and clears links on archival', async () => {
  await truncateAllTables();
  const a = await registerOwnerAndCompany({
    email: 'services@example.test',
    ownerName: 'Owner',
    companyName: 'Salon',
    businessType: 'BEAUTY_SALON',
    password: 'BranchPassword123!',
    termsAccepted: true,
  });
  const b = await createCompanyFactory({});
  const companyId = a.company.id;
  const app = request(createApp());
  const branch = await prisma.branch.create({
    data: { companyId, name: 'East', timezone: 'Asia/Bishkek' },
  });
  const url = '/api/v1/company/branches/' + branch.id + '/services';
  const auth = { Authorization: 'Bearer ' + a.accessToken };
  const assign = (serviceId: string) => app.put(url).set(auth).send({ serviceId, assigned: true });
  const service = await createServiceFactory(companyId);
  const foreign = await createServiceFactory(b.id);
  await assign(foreign.id).expect(404);
  await expect(
    prisma.branchService.create({
      data: { companyId, branchId: branch.id, serviceId: foreign.id },
    }),
  ).rejects.toMatchObject({ code: 'P2003' });
  const disabled = await createServiceFactory(companyId, { isActive: false });
  await assign(disabled.id).expect(404);
  await assign(service.id).expect(204);
  const where = { companyId, branchId: branch.id, serviceId: service.id };
  expect(await prisma.branchService.count({ where })).toBe(1);
  await app
    .delete('/api/v1/services/' + service.id)
    .set(auth)
    .expect(204);
  expect(await prisma.branchService.count({ where })).toBe(0);
  await assign(service.id).expect(404);
});

it('allows adjacent intervals and rejects stale writes, invalid closures, overlap and foreign access', async () => {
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
  const a = await register('schedule@example.test'),
    b = await register('another@example.test');
  const companyId = a.company.id;
  const app = request(createApp());
  const branch = await prisma.branch.create({
    data: { companyId, name: 'West', timezone: 'Asia/Bishkek' },
  });
  const url = '/api/v1/company/branches/' + branch.id + '/schedule';
  const save = (input: object, token = a.accessToken) =>
    app
      .put(url)
      .set('Authorization', 'Bearer ' + token)
      .send(input);
  const interval = { dayOfWeek: 1, startMin: 540, endMin: 720 };
  const data = {
    version: 0,
    closedDates: ['2027-01-01'],
    hours: [interval, { dayOfWeek: 1, startMin: 720, endMin: 900 }],
  };
  await save(data, b.accessToken).expect(404);
  await save({ ...data, closedDates: ['2027-02-29'] }).expect(400);
  await save({ ...data, hours: [interval, { ...interval, startMin: 600 }] }).expect(400);
  const results = await Promise.all([save(data), save(data)]);
  expect(results.map((r) => r.status).sort()).toEqual([200, 409]);
  expect(results.find((r) => r.status === 200)?.body).toMatchObject({
    data: { scheduleVersion: 1, closedDates: data.closedDates, hours: data.hours },
  });
  const scope = { companyId, branchId: branch.id };
  await expect(
    prisma.branchHours.create({ data: { ...scope, ...interval, startMin: 590 } }),
  ).rejects.toThrow(/BranchHours_no_overlap|exclusion constraint/);
  expect(await prisma.branchHours.count({ where: scope })).toBe(2);
  await save({ ...data, version: 1, hours: [] }).expect(200);
  expect(await prisma.branchHours.count({ where: scope })).toBe(0);
});
