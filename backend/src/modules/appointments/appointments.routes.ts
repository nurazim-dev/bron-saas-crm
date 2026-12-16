import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { requireWritableSubscription } from '../../middleware/billing.js';
import { requirePermission } from '../../middleware/require-role.js';
import { validate } from '../../middleware/validate.js';
import {
  changeAppointmentStatusController,
  createAppointmentController,
  deleteAppointmentController,
  overviewController,
  getAppointmentController,
  listAppointmentsController,
  markReminderSentController,
  prepaymentActionController,
  updateAppointmentController,
} from './appointments.controller.js';
import {
  overviewQuerySchema,
  appointmentIdParamsSchema,
  createAppointmentBodySchema,
  listAppointmentsQuerySchema,
  prepaymentActionBodySchema,
  updateAppointmentBodySchema,
  updateAppointmentStatusBodySchema,
} from './appointments.schemas.js';

export const appointmentsRouter = Router();

appointmentsRouter.get(
  '/',
  authenticate,
  requirePermission('booking.read'),
  validate({ query: listAppointmentsQuerySchema }),
  listAppointmentsController,
);

appointmentsRouter.post(
  '/',
  authenticate,
  requirePermission('booking.create'),
  requireWritableSubscription,
  validate({ body: createAppointmentBodySchema }),
  createAppointmentController,
);

appointmentsRouter.get(
  '/overview',
  authenticate,
  requirePermission('booking.read'),
  validate({ query: overviewQuerySchema }),
  overviewController,
);
appointmentsRouter.get(
  '/:id',
  authenticate,
  requirePermission('booking.read'),
  validate({ params: appointmentIdParamsSchema }),
  getAppointmentController,
);

appointmentsRouter.patch(
  '/:id',
  authenticate,
  requirePermission('booking.update'),
  requireWritableSubscription,
  validate({ params: appointmentIdParamsSchema, body: updateAppointmentBodySchema }),
  updateAppointmentController,
);

appointmentsRouter.post(
  '/:id/status',
  authenticate,
  requirePermission('booking.status'),
  requireWritableSubscription,
  validate({ params: appointmentIdParamsSchema, body: updateAppointmentStatusBodySchema }),
  changeAppointmentStatusController,
);

appointmentsRouter.post(
  '/:id/reminder-sent',
  authenticate,
  requirePermission('booking.update'),
  requireWritableSubscription,
  validate({ params: appointmentIdParamsSchema }),
  markReminderSentController,
);

appointmentsRouter.post(
  '/:id/prepayment',
  authenticate,
  requirePermission('booking.prepayment'),
  requireWritableSubscription,
  validate({ params: appointmentIdParamsSchema, body: prepaymentActionBodySchema }),
  prepaymentActionController,
);

appointmentsRouter.delete(
  '/:id',
  authenticate,
  requireWritableSubscription,
  requirePermission('booking.delete'),
  validate({ params: appointmentIdParamsSchema }),
  deleteAppointmentController,
);
