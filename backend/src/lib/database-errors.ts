function extractSqlState(err: unknown): string | undefined {
  if (typeof err !== 'object' || err === null) return undefined;
  const record = err as Record<string, unknown>;
  if (typeof record.code === 'string' && record.code === '23P01') {
    return '23P01';
  }
  if (typeof record.meta === 'object' && record.meta !== null) {
    const meta = record.meta as Record<string, unknown>;
    if (typeof meta.code === 'string') return meta.code;
    if (typeof meta.driverAdapterError === 'object' && meta.driverAdapterError !== null) {
      const driverErr = meta.driverAdapterError as Record<string, unknown>;
      if (typeof driverErr.cause === 'object' && driverErr.cause !== null) {
        const cause = driverErr.cause as Record<string, unknown>;
        if (typeof cause.originalCode === 'string') return cause.originalCode;
        if (typeof cause.code === 'string') return cause.code;
      }
    }
  }
  if (
    typeof record.message === 'string' &&
    record.message.includes('Appointment_no_overlapping_active_slots')
  ) {
    return '23P01';
  }
  return undefined;
}

export function isExclusionConstraintError(err: unknown): boolean {
  return extractSqlState(err) === '23P01';
}
