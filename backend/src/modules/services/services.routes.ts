import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { requireWritableSubscription } from '../../middleware/billing.js';
import { requirePermission } from '../../middleware/require-role.js';
import { validate } from '../../middleware/validate.js';
import {
  createServiceController,
  createServicePackageController,
  deleteServiceController,
  deleteServicePackageController,
  getServiceController,
  listServicePackagesController,
  listServicesController,
  updateServiceController,
  updateServicePackageController,
} from './services.controller.js';
import {
  createServiceBodySchema,
  createServicePackageBodySchema,
  serviceIdParamsSchema,
  updateServiceBodySchema,
  updateServicePackageBodySchema,
} from './services.schemas.js';

export const servicesRouter = Router();

servicesRouter.get('/packages', authenticate, listServicePackagesController);

servicesRouter.post(
  '/packages',
  authenticate,
  requireWritableSubscription,
  requirePermission('service.manage'),
  validate({ body: createServicePackageBodySchema }),
  createServicePackageController,
);

servicesRouter.patch(
  '/packages/:id',
  authenticate,
  requireWritableSubscription,
  requirePermission('service.manage'),
  validate({ params: serviceIdParamsSchema, body: updateServicePackageBodySchema }),
  updateServicePackageController,
);

servicesRouter.delete(
  '/packages/:id',
  authenticate,
  requireWritableSubscription,
  requirePermission('service.manage'),
  validate({ params: serviceIdParamsSchema }),
  deleteServicePackageController,
);

servicesRouter.get('/', authenticate, listServicesController);

servicesRouter.post(
  '/',
  authenticate,
  requireWritableSubscription,
  requirePermission('service.manage'),
  validate({ body: createServiceBodySchema }),
  createServiceController,
);

servicesRouter.get(
  '/:id',
  authenticate,
  validate({ params: serviceIdParamsSchema }),
  getServiceController,
);

servicesRouter.patch(
  '/:id',
  authenticate,
  requireWritableSubscription,
  requirePermission('service.manage'),
  validate({ params: serviceIdParamsSchema, body: updateServiceBodySchema }),
  updateServiceController,
);

servicesRouter.delete(
  '/:id',
  authenticate,
  requireWritableSubscription,
  requirePermission('service.manage'),
  validate({ params: serviceIdParamsSchema }),
  deleteServiceController,
);
