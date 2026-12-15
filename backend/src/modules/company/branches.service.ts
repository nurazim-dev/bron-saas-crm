import { AuditActor, Prisma } from '../../generated/prisma/client.js';
import { now } from '../../lib/clock.js';
import { audit, type AuditRequestContext } from '../../lib/audit.js';
import { AppError } from '../../lib/errors.js';
import { normalizePhoneE164 } from '../../lib/phone.js';
import { prisma } from '../../lib/prisma.js';
import type { BranchInput, ScheduleInput } from './company.schemas.js';

const selectBranch = (companyId: string) =>
  ({
    scheduleVersion: true,
    closedDates: true,
    hours: {
      where: { companyId },
      select: { dayOfWeek: true, startMin: true, endMin: true },
      orderBy: [{ dayOfWeek: 'asc' }, { startMin: 'asc' }],
    },
    services: {
      where: { companyId, service: { companyId, deletedAt: null } },
      select: { serviceId: true },
    },
    staff: { where: { companyId, user: { companyId, deletedAt: null } }, select: { userId: true } },
    id: true,
    name: true,
    address: true,
    phone: true,
    timezone: true,
    isPrimary: true,
  }) satisfies Prisma.BranchSelect;
export function listBranches(companyId: string) {
  return prisma.branch.findMany({
    where: { companyId, archivedAt: null },
    select: selectBranch(companyId),
    orderBy: [{ isPrimary: 'desc' }, { name: 'asc' }, { id: 'asc' }],
  });
}

type Change =
  | { action: 'create'; input: BranchInput }
  | { action: 'update'; id: string; input: BranchInput }
  | { action: 'archive'; id: string };

export async function changeBranch(
  actor: { companyId: string; userId: string },
  change: Change,
  context: AuditRequestContext,
) {
  const { companyId, userId } = actor;
  try {
    return await prisma.$transaction(async (tx) => {
      const fields = (input: BranchInput) => ({
        ...input,
        phone: input.phone ? normalizePhoneE164(input.phone) : null,
      });
      const row =
        change.action === 'create'
          ? await tx.branch.create({
              data: { companyId, ...fields(change.input) },
              select: selectBranch(companyId),
            })
          : await tx.branch.update({
              where: { id: change.id, companyId, isPrimary: false, archivedAt: null },
              data: change.action === 'archive' ? { archivedAt: now() } : fields(change.input),
              select: selectBranch(companyId),
            });
      await audit(tx, {
        actorType: AuditActor.USER,
        actorId: userId,
        companyId,
        action: 'branch.' + change.action,
        entityType: 'Branch',
        entityId: row.id,
        context,
      });
      return row;
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') throw new AppError('NOT_FOUND', 404, 'Branch not found');
      if (error.code === 'P2002') throw new AppError('CONFLICT', 409, 'Branch name already exists');
    }
    throw error;
  }
}

async function lockAdditionalBranch(
  tx: Pick<Prisma.TransactionClient, '$queryRaw'>,
  companyId: string,
  branchId: string,
) {
  const branches = await tx.$queryRaw<
    { id: string }[]
  >`SELECT id FROM "Branch" WHERE id=${branchId}::uuid AND "companyId"=${companyId}::uuid AND NOT "isPrimary" AND "archivedAt" IS NULL FOR UPDATE`;
  if (!branches.length) throw new AppError('NOT_FOUND', 404, 'Branch not found');
}
export async function setBranchStaff(
  actor: { companyId: string; userId: string },
  branchId: string,
  userId: string,
  assigned: boolean,
  context: AuditRequestContext,
) {
  const { companyId } = actor;
  return prisma.$transaction(async (tx) => {
    await lockAdditionalBranch(tx, companyId, branchId);
    const staff = await tx.$queryRaw<
      { id: string }[]
    >`SELECT id FROM "User" WHERE id=${userId}::uuid AND "companyId"=${companyId}::uuid AND "deletedAt" IS NULL AND ("isActive" OR NOT ${assigned}) FOR UPDATE`;
    if (!staff.length) throw new AppError('NOT_FOUND', 404, 'Staff member not found');
    const link = { companyId, branchId, userId };
    const result = assigned
      ? await tx.branchStaff.createMany({ data: [link], skipDuplicates: true })
      : await tx.branchStaff.deleteMany({ where: link });
    if (result.count)
      await audit(tx, {
        actorType: AuditActor.USER,
        actorId: actor.userId,
        companyId,
        action: assigned ? 'branch.staff.assign' : 'branch.staff.remove',
        entityType: 'Branch',
        entityId: branchId,
        metadata: { userId },
        context,
      });
  });
}

export async function setBranchService(
  actor: { companyId: string; userId: string },
  branchId: string,
  serviceId: string,
  assigned: boolean,
  context: AuditRequestContext,
) {
  const { companyId } = actor;
  return prisma.$transaction(async (tx) => {
    await lockAdditionalBranch(tx, companyId, branchId);
    const service = await tx.$queryRaw<
      { id: string }[]
    >`SELECT id FROM "Service" WHERE id=${serviceId}::uuid AND "companyId"=${companyId}::uuid AND "deletedAt" IS NULL AND ("isActive" OR NOT ${assigned}) FOR UPDATE`;
    if (!service.length) throw new AppError('NOT_FOUND', 404, 'Service not found');
    const link = { companyId, branchId, serviceId };
    const result = assigned
      ? await tx.branchService.createMany({ data: [link], skipDuplicates: true })
      : await tx.branchService.deleteMany({ where: link });
    if (result.count)
      await audit(tx, {
        actorType: AuditActor.USER,
        actorId: actor.userId,
        companyId,
        action: assigned ? 'branch.service.assign' : 'branch.service.remove',
        entityType: 'Branch',
        entityId: branchId,
        metadata: { serviceId },
        context,
      });
  });
}

export async function replaceBranchSchedule(
  actor: { companyId: string; userId: string },
  branchId: string,
  input: ScheduleInput,
  context: AuditRequestContext,
) {
  const { companyId } = actor;
  return prisma.$transaction(async (tx) => {
    await lockAdditionalBranch(tx, companyId, branchId);
    const updated = await tx.branch.updateMany({
      where: { id: branchId, companyId, scheduleVersion: input.version },
      data: { closedDates: [...input.closedDates].sort(), scheduleVersion: { increment: 1 } },
    });
    if (!updated.count)
      throw new AppError('CONFLICT', 409, 'Расписание уже изменено. Обновите страницу.');
    await tx.branchHours.deleteMany({ where: { companyId, branchId } });
    if (input.hours.length)
      await tx.branchHours.createMany({
        data: input.hours.map((h) => ({ ...h, companyId, branchId })),
      });
    await audit(tx, {
      actorType: AuditActor.USER,
      actorId: actor.userId,
      companyId,
      action: 'branch.schedule.update',
      entityType: 'Branch',
      entityId: branchId,
      metadata: {
        version: input.version + 1,
        intervals: input.hours.length,
        closures: input.closedDates.length,
      },
      context,
    });
    return tx.branch.findFirstOrThrow({
      where: { companyId, id: branchId },
      select: selectBranch(companyId),
    });
  });
}
