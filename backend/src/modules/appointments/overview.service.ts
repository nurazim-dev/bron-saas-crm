import { Prisma, Role } from '../../generated/prisma/client.js';
import { now } from '../../lib/clock.js';
import { addDaysToLocalDate, getTodayLocalDate, getLocalDayBoundsUtc } from '../../lib/datetime.js';
import { prisma } from '../../lib/prisma.js';
import type { AuthenticatedActor } from '../../types/express.js';
import { appointmentInclude, serializeAppointment } from './appointments.service.js';
import { ACTIVE_SLOT_STATUSES, UPCOMING_ACTIVE_STATUSES } from './status-transitions.js';

export function getOverview(actor: AuthenticatedActor, requestedDate?: string) {
  const { companyId } = actor;
  return prisma.$transaction(
    async (tx) => {
      const { timezone } = await tx.company.findUniqueOrThrow({
        where: { id: companyId },
        select: { timezone: true },
      });
      const instant = now();
      const today = getTodayLocalDate(timezone, instant);
      const date = requestedDate ?? today;
      const { startUtc: gte, endUtc: lt } = getLocalDayBoundsUtc(date, timezone);
      const scope = {
        companyId,
        deletedAt: null,
        ...(actor.role === Role.MASTER ? { masterId: actor.userId } : {}),
      };
      const groups = await tx.appointment.groupBy({
        by: ['status'],
        where: { ...scope, startAt: { gte, lt } },
        _count: { _all: true },
        _sum: { price: true },
      });
      let scheduled = 0,
        completed = 0,
        cancelled = 0,
        noShow = 0,
        value = new Prisma.Decimal(0);
      for (const { status, _count, _sum } of groups) {
        if (UPCOMING_ACTIVE_STATUSES.includes(status)) scheduled += _count._all;
        if (status === 'COMPLETED') completed = _count._all;
        if (status === 'CANCELLED') cancelled = _count._all;
        if (status === 'NO_SHOW') noShow = _count._all;
        if (ACTIVE_SLOT_STATUSES.includes(status)) value = value.plus(_sum.price ?? 0);
      }
      const upcomingScope = {
        ...scope,
        status: { in: [...UPCOMING_ACTIVE_STATUSES] },
        startAt: {
          gte: instant,
          lt: getLocalDayBoundsUtc(addDaysToLocalDate(today, 30, timezone), timezone).startUtc,
        },
      };
      const upcoming = await tx.appointment.findMany({
        where: upcomingScope,
        orderBy: [{ startAt: 'asc' }, { id: 'asc' }],
        include: appointmentInclude,
        take: 5,
      });
      const pending = await tx.appointment.count({
        where: { ...upcomingScope, prepaymentStatus: 'PENDING' },
      });
      let netPayments: string | null = null;
      if (actor.role === Role.OWNER) {
        const payments = await tx.businessPayment.groupBy({
          by: ['kind'],
          where: { companyId, currency: 'KGS', status: 'CONFIRMED', paidAt: { gte, lt } },
          _sum: { amount: true },
        });
        netPayments = payments
          .reduce(
            (sum, row) =>
              row.kind === 'REFUND'
                ? sum.minus(row._sum.amount ?? 0)
                : sum.plus(row._sum.amount ?? 0),
            new Prisma.Decimal(0),
          )
          .toFixed(2);
      }
      return {
        date,
        today,
        scheduled,
        completed,
        cancelled,
        noShow,
        noShowRate:
          completed + noShow ? Math.round((noShow * 1000) / (completed + noShow)) / 10 : null,
        visitValue: value.toFixed(2),
        netPayments,
        pending,
        upcoming: upcoming.map((row) => serializeAppointment(row)),
      };
    },
    { isolationLevel: 'RepeatableRead' },
  );
}
