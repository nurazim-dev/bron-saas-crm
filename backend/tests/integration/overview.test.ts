import { randomBytes } from 'node:crypto';
import request from 'supertest';
import { it, expect } from 'vitest';
import { createApp } from '../../src/app.js';
import { prisma } from '../../src/lib/prisma.js';
import { signAccessToken } from '../../src/lib/jwt.js';
import {
  getTodayLocalDate,
  addDaysToLocalDate,
  getLocalDayBoundsUtc,
  addMinutesUtc,
} from '../../src/lib/datetime.js';
import { truncateAllTables } from '../helpers/db.js';
import {
  createCompanyFactory,
  createUserFactory,
  createServiceFactory,
  createAppointmentFactory,
} from '../helpers/factories.js';

it('aggregates the whole local day while isolating companies, masters and confirmed money', async () => {
  await truncateAllTables();
  const company = await createCompanyFactory(),
    companyId = company.id;
  const owner = await createUserFactory(companyId, { role: 'OWNER' }),
    master = await createUserFactory(companyId, { role: 'MASTER' });
  const service = await createServiceFactory(companyId);
  const date = addDaysToLocalDate(getTodayLocalDate(company.timezone), 2, company.timezone);
  const { startUtc: startAt, endUtc } = getLocalDayBoundsUtc(date, company.timezone);
  const base = { companyId, masterId: owner.id, serviceId: service.id, startAt };
  const first = await createAppointmentFactory({ ...base, status: 'COMPLETED', price: '10.20' });
  await createAppointmentFactory({ ...base, masterId: master.id, price: '20.10' });
  await createAppointmentFactory({ ...base, startAt: endUtc, status: 'NO_SHOW' });
  await createAppointmentFactory({ ...base, status: 'NO_SHOW' });
  await createAppointmentFactory({ ...base, status: 'CANCELLED', deletedAt: startAt });
  const { clientId, clientName, clientPhone, source, endAt } = first;
  await prisma.appointment.createMany({
    data: Array.from({ length: 201 }, () => ({
      ...base,
      endAt,
      clientId,
      clientName,
      clientPhone,
      source,
      status: 'CANCELLED' as const,
      price: 100,
      manageToken: randomBytes(32).toString('base64url'),
    })),
  });
  const other = await createCompanyFactory();
  await createAppointmentFactory({
    companyId: other.id,
    masterId: (await createUserFactory(other.id)).id,
    serviceId: (await createServiceFactory(other.id)).id,
    startAt,
  });
  const payment = {
    companyId,
    paidAt: startAt,
    amount: '55.50',
    method: 'CASH' as const,
    status: 'CONFIRMED' as const,
  };
  await prisma.businessPayment.createMany({
    data: [
      payment,
      { ...payment, kind: 'REFUND', amount: '5.30' },
      { ...payment, status: 'PENDING' },
      { ...payment, companyId: other.id },
      { ...payment, paidAt: addMinutesUtc(startAt, -1) },
    ],
  });
  const app = request(createApp());
  const get = (user: typeof owner) =>
    app
      .get('/api/v1/appointments/overview')
      .set(
        'Authorization',
        'Bearer ' +
          signAccessToken({ sub: user.id, companyId, role: user.role, tv: user.tokenVersion }),
      )
      .query({ date });
  await get(owner).query({ companyId: other.id }).expect(400);
  const full = await get(owner).expect(200);
  expect((full.body as { data: unknown }).data).toMatchObject({
    date,
    scheduled: 1,
    completed: 1,
    cancelled: 201,
    noShow: 1,
    noShowRate: 50,
    visitValue: '30.30',
    netPayments: '50.20',
  });
  const own = await get(master).expect(200);
  expect((own.body as { data: unknown }).data).toMatchObject({
    date,
    scheduled: 1,
    completed: 0,
    cancelled: 0,
    noShow: 0,
    noShowRate: null,
    visitValue: '20.10',
    netPayments: null,
    upcoming: [{ masterId: master.id }],
  });
});
