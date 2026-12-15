import { AuditActor, Prisma } from '../../generated/prisma/client.js';
import { now } from '../../lib/clock.js';
import { audit, type AuditRequestContext } from '../../lib/audit.js';
import { AppError } from '../../lib/errors.js';
import { normalizePhoneE164 } from '../../lib/phone.js';
import { prisma } from '../../lib/prisma.js';
import type { BranchInput } from './company.schemas.js';

const select = {
  id: true,
  name: true,
  address: true,
  phone: true,
  timezone: true,
  isPrimary: true,
} as const;
export function listBranches(companyId: string) {
  return prisma.branch.findMany({
    where: { companyId, archivedAt: null },
    select,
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
          ? await tx.branch.create({ data: { companyId, ...fields(change.input) }, select })
          : await tx.branch.update({
              where: { id: change.id, companyId, isPrimary: false, archivedAt: null },
              data: change.action === 'archive' ? { archivedAt: now() } : fields(change.input),
              select,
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
