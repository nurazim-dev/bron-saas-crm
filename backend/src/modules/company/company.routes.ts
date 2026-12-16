import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { requireWritableSubscription } from '../../middleware/billing.js';
import { requirePermission } from '../../middleware/require-role.js';
import { validate } from '../../middleware/validate.js';
import {
  getCompanyCapabilitiesController,
  getCompanyController,
  updateCompanyController,
} from './company.controller.js';
import {
  assignService,
  saveSchedule,
  assignStaff,
  branches,
  createBranch,
  updateBranch,
  archiveBranch,
} from './branches.controller.js';
import {
  scheduleBody,
  branchServiceBody,
  branchStaffBody,
  branchBody,
  branchParams,
  updateCompanyBodySchema,
} from './company.schemas.js';

export const companyRouter = Router();

companyRouter.get('/', authenticate, getCompanyController);
companyRouter.get('/capabilities', authenticate, getCompanyCapabilitiesController);

companyRouter.patch(
  '/',
  authenticate,
  requireWritableSubscription,
  requirePermission('organization.manage'),
  validate({ body: updateCompanyBodySchema }),
  updateCompanyController,
);

const owner = [authenticate, requirePermission('organization.manage')];
companyRouter.get('/branches', ...owner, branches);
companyRouter.post(
  '/branches',
  ...owner,
  requireWritableSubscription,
  validate({ body: branchBody }),
  createBranch,
);
companyRouter.put(
  '/branches/:id',
  ...owner,
  requireWritableSubscription,
  validate({ params: branchParams, body: branchBody }),
  updateBranch,
);
companyRouter.delete(
  '/branches/:id',
  ...owner,
  requireWritableSubscription,
  validate({ params: branchParams }),
  archiveBranch,
);

companyRouter.put(
  '/branches/:id/staff',
  ...owner,
  requirePermission('staff.manage'),
  requireWritableSubscription,
  validate({ params: branchParams, body: branchStaffBody }),
  assignStaff,
);
companyRouter.put(
  '/branches/:id/services',
  ...owner,
  requirePermission('service.manage'),
  requireWritableSubscription,
  validate({ params: branchParams, body: branchServiceBody }),
  assignService,
);

companyRouter.put(
  '/branches/:id/schedule',
  ...owner,
  requireWritableSubscription,
  validate({ params: branchParams, body: scheduleBody }),
  saveSchedule,
);
