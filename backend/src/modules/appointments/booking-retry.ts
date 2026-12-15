import { createHash, createHmac } from 'node:crypto';
import { now } from '../../lib/clock.js';
import { addDurationMsUtc } from '../../lib/datetime.js';
import { AppError } from '../../lib/errors.js';
import type { TransactionClient } from './appointments.service.js';

export function bookingRequest(key: string | undefined, scope: string, input: object) {
  if (key === undefined) return undefined;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(key)) {
    throw new AppError('VALIDATION_ERROR', 400, 'Invalid idempotency key');
  }
  const nonce = key.toLowerCase();
  return {
    requestKeyHash: createHash('sha256')
      .update(scope + '|' + nonce)
      .digest('hex'),
    requestBodyHash: createHmac('sha256', nonce).update(JSON.stringify(input)).digest('hex'),
    replayUntil: addDurationMsUtc(now(), 15 * 60_000),
  };
}

export const retryConflict = () => new AppError('CONFLICT', 409, 'Booking request already used');

// Serialize the same request even if two any-master attempts chose different candidates.
// Keep the unique key on archived rows to prevent an old retry from resurrecting a visit.
export async function previousBooking(
  tx: TransactionClient,
  companyId: string,
  request: ReturnType<typeof bookingRequest>,
) {
  if (!request) return null;
  const { requestKeyHash, requestBodyHash } = request;
  await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${companyId} || ':' || ${requestKeyHash},0))`;
  const [row] = await tx.$queryRaw<{ id: string; allowed: boolean }[]>`
 SELECT id, ("deletedAt" IS NULL AND "requestBodyHash"=${requestBodyHash} AND "replayUntil" > ${now()} AND "status"='SCHEDULED') AS allowed
 FROM "Appointment" WHERE "companyId"=${companyId}::uuid AND "requestKeyHash"=${requestKeyHash} FOR SHARE`;
  if (row && !row.allowed) throw retryConflict();
  return row?.id ?? null;
}
