import type { RequestHandler } from 'express';
import type { Role } from '../generated/prisma/client.js';
import { AppError } from '../lib/errors.js';

export function requireRole(...allowedRoles: Role[]): RequestHandler {
  const allowedSet = new Set<Role>(allowedRoles);
  return (req, _res, next) => {
    if (!req.auth) {
      throw new AppError('UNAUTHENTICATED', 401, 'Authentication required');
    }
    if (!allowedSet.has(req.auth.role)) {
      throw new AppError('FORBIDDEN', 403, 'Insufficient permissions');
    }
    next();
  };
}

// Resource ownership (e.g. a master's own bookings) is enforced in the service.
const owner = ['OWNER'] as const;
const staff = ['OWNER', 'MANAGER', 'MASTER'] as const;
export const permissions = {
  'booking.read': staff,
  'booking.create': staff,
  'booking.update': staff,
  'booking.status': staff,
  'booking.prepayment': staff,
  'booking.delete': owner,
  'customer.read': staff,
  'customer.update': owner,
  'staff.list': ['OWNER', 'MANAGER'],
  'staff.manage': owner,
  'service.manage': owner,
  'finance.read': owner,
  'finance.manage': owner,
  'reports.read': owner,
  'reports.personal': ['OWNER', 'MASTER'],
  'reports.export': owner,
  'billing.manage': owner,
  'organization.manage': owner,
} as const satisfies Record<string, readonly Role[]>;

export function requirePermission(permission: keyof typeof permissions): RequestHandler {
  return requireRole(...permissions[permission]);
}
