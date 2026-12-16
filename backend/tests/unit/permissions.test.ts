import { expect, it } from 'vitest';
import { permissions } from '../../src/middleware/require-role.js';
import { Role } from '../../src/generated/prisma/client.js';

it('restricts non-owner grants to the reviewed operations', () => {
  const shared = [
    'booking.create',
    'booking.prepayment',
    'booking.read',
    'booking.status',
    'booking.update',
    'customer.read',
  ];
  const grants = (role: Role) =>
    Object.entries(permissions)
      .filter(([, roles]) => roles.some((r) => r === role))
      .map(([name]) => name)
      .sort();
  expect(grants(Role.MANAGER)).toEqual([...shared, 'staff.list']);
  expect(grants(Role.MASTER)).toEqual([...shared, 'reports.personal']);
  expect(grants(Role.OWNER)).toEqual(Object.keys(permissions).sort());
});
