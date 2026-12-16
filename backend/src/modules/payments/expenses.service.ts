import { createHash } from 'node:crypto';
import { AuditActor, Prisma, type Expense } from '../../generated/prisma/client.js';
import { audit, type AuditRequestContext } from '../../lib/audit.js';
import { now } from '../../lib/clock.js';
import { getTodayLocalDate, localDateTimeToUtc } from '../../lib/datetime.js';
import { AppError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import type { AuthenticatedActor } from '../../types/express.js';
import type {
  ExpenseInput,
  ExpenseList,
  BusinessPaymentsSummaryQuery,
} from './payments.schemas.js';

// PostgreSQL DATE stores the calendar label, independent of the company's UTC offset.
function dateOnly(date: string) {
  return localDateTimeToUtc(date, '00:00', 'UTC');
}
export function expensePeriod(query: BusinessPaymentsSummaryQuery) {
  return { gte: dateOnly(query.from), lte: dateOnly(query.to) };
}
function serialize(row: Expense) {
  return {
    id: row.id,
    category: row.category,
    spentOn: row.spentOn.toISOString().slice(0, 10),
    amount: row.amount.toFixed(2),
    voidedAt: row.voidedAt?.toISOString() ?? null,
    voidReason: row.voidReason,
  };
}
export async function listExpenses(companyId: string, query: ExpenseList) {
  const rows = await prisma.expense.findMany({
    where: { companyId, spentOn: expensePeriod(query) },
    orderBy: [{ spentOn: 'desc' }, { createdAt: 'desc' }, { id: 'desc' }],
    take: 21,
    skip: (query.page - 1) * 20,
  });
  return {
    data: rows.slice(0, 20).map(serialize),
    meta: { page: query.page, hasMore: rows.length > 20 },
  };
}

export function recordExpense(
  actor: AuthenticatedActor,
  input: ExpenseInput,
  context: AuditRequestContext,
) {
  const { companyId, userId: actorId } = actor;
  const amount = new Prisma.Decimal(input.amount);
  const spentOn = dateOnly(input.spentOn);
  const key = createHash('sha256')
    .update(companyId + ':expense:' + input.requestId)
    .digest('hex');
  // Stable tenant-specific UUIDv8 for retries. The request UUID is never a lookup across companies.
  const id = [
    key.slice(0, 8),
    key.slice(8, 12),
    '8' + key.slice(13, 16),
    'a' + key.slice(17, 20),
    key.slice(20, 32),
  ].join('-');
  return prisma.$transaction(async (tx) => {
    const company = await tx.company.findUniqueOrThrow({
      where: { id: companyId },
      select: { timezone: true },
    });
    const createdAt = now();
    if (input.spentOn > getTodayLocalDate(company.timezone, createdAt))
      throw new AppError('VALIDATION_ERROR', 400, 'Расход нельзя записать будущей датой');
    const result = await tx.expense.createMany({
      data: [{ id, companyId, createdAt, spentOn, amount, category: input.category }],
      skipDuplicates: true,
    });
    const row = await tx.expense.findUniqueOrThrow({ where: { id, companyId } });
    if (result.count === 0) {
      if (
        !amount.eq(row.amount) ||
        row.category !== input.category ||
        row.spentOn.getTime() !== spentOn.getTime()
      )
        throw new AppError('CONFLICT', 409, 'Расход с этим ключом уже записан');
    } else
      await audit(tx, {
        actorType: AuditActor.USER,
        actorId,
        companyId,
        action: 'expense.create',
        entityType: 'Expense',
        entityId: id,
        context,
      });
    return serialize(row);
  });
}
export function voidExpense(
  actor: AuthenticatedActor,
  id: string,
  reason: string,
  context: AuditRequestContext,
) {
  const { companyId, userId: actorId } = actor;
  return prisma.$transaction(async (tx) => {
    const result = await tx.expense.updateMany({
      where: { id, companyId, voidedAt: null },
      data: { voidedAt: now(), voidReason: reason },
    });
    if (!result.count) {
      if (!(await tx.expense.findUnique({ where: { companyId, id }, select: { id: true } })))
        throw new AppError('NOT_FOUND', 404, 'Расход не найден');
      throw new AppError('CONFLICT', 409, 'Расход уже аннулирован');
    }
    await audit(tx, {
      actorType: AuditActor.USER,
      actorId,
      companyId,
      action: 'expense.void',
      entityType: 'Expense',
      entityId: id,
      context,
    });
  });
}
