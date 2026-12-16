import { computeAvailableSlotsForDate } from '../../src/modules/availability/availability.service.js';
import { it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { prisma } from '../../src/lib/prisma.js';
import {
  addDaysToLocalDate,
  getIsoWeekdayOfLocalDate,
  getTodayLocalDate,
  localDateTimeToUtc,
} from '../../src/lib/datetime.js';
import { registerOwnerAndCompany } from '../../src/modules/auth/auth.service.js';
import { truncateAllTables } from '../helpers/db.js';
import { createServiceFactory, createAppointmentFactory } from '../helpers/factories.js';

it('fits entire visits into a branch shift across two company dates and respects closures', async () => {
  await truncateAllTables();
  const owner = await registerOwnerAndCompany({
    email: 'availability@example.test',
    ownerName: 'Owner',
    companyName: 'Salon',
    businessType: 'BEAUTY_SALON',
    password: 'BranchPassword123!',
    termsAccepted: true,
  });
  const companyId = owner.company.id,
    userId = owner.user.id;
  const timezone = 'Asia/Tokyo',
    date = addDaysToLocalDate(getTodayLocalDate(timezone), 4, timezone);
  const prior = addDaysToLocalDate(date, -1, timezone);
  const dayOfWeek = getIsoWeekdayOfLocalDate(date, timezone);
  const service = await createServiceFactory(companyId, { durationMin: 30 });
  const serviceId = service.id;
  await prisma.masterService.create({ data: { serviceId, userId, customDurationMin: 60 } });
  await prisma.workingHours.createMany({
    data: [
      {
        userId,
        dayOfWeek: getIsoWeekdayOfLocalDate(prior, timezone),
        startTime: '21:00',
        endTime: '23:30',
      },
      { userId, dayOfWeek, startTime: '00:00', endTime: '04:00' },
    ],
  });
  const branch = await prisma.branch.create({ data: { companyId, name: 'East', timezone } });
  const branchId = branch.id;
  const base = { companyId, branchId };
  await prisma.branchHours.createMany({
    data: [
      { ...base, dayOfWeek, startMin: 30, endMin: 90 },
      { ...base, dayOfWeek, startMin: 180, endMin: 270 },
    ],
  });
  const app = request(createApp());
  const check = () =>
    app
      .get('/api/v1/availability')
      .set('Authorization', 'Bearer ' + owner.accessToken)
      .query({ branchId, masterId: userId, serviceId, date });
  await check().expect(404);
  await prisma.branchStaff.create({ data: { ...base, userId } });
  await check().expect(404);
  await prisma.branchService.create({ data: { ...base, serviceId } });
  const company = await prisma.company.findUniqueOrThrow({ where: { id: companyId } });
  const edge = await computeAvailableSlotsForDate(prisma, {
    company: { ...company, maxAdvanceDays: 1 },
    master: { id: userId },
    service,
    date,
    now: localDateTimeToUtc(prior, '00:30', company.timezone),
  });
  expect(edge.slots.map((s) => s.label)).toEqual(['00:00', '00:30']);
  const iso = (time: string) => localDateTimeToUtc(date, time, timezone).toISOString();
  const first = await check().expect(200);
  expect(first.body).toEqual({
    data: {
      timezone,
      date,
      slots: ['00:30', '03:00', '03:30'].map((label) => ({ label, startAt: iso(label) })),
    },
  });
  await createAppointmentFactory({
    companyId,
    masterId: userId,
    serviceId,
    startAt: localDateTimeToUtc(date, '03:00', timezone),
    endAt: localDateTimeToUtc(date, '04:00', timezone),
  });
  const after = await check().expect(200);
  expect(after.body).toEqual({
    data: { timezone, date, slots: [{ label: '00:30', startAt: iso('00:30') }] },
  });
  await prisma.branch.update({ where: { id: branchId, companyId }, data: { closedDates: [date] } });
  const closed = await check().expect(200);
  expect(closed.body).toEqual({ data: { timezone, date, slots: [] } });
});
