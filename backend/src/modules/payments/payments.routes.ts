import { Router, raw } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import {
  requireFeatureIfSubscribed,
  requireWritableSubscription,
} from '../../middleware/billing.js';
import { createRateLimiter } from '../../middleware/rate-limit.js';
import { requirePermission } from '../../middleware/require-role.js';
import { validate } from '../../middleware/validate.js';
import {
  expensesController,
  recordExpenseController,
  voidExpenseController,
  confirmBusinessPaymentController,
  createBusinessPaymentController,
  getBusinessPaymentsSummaryController,
  listBusinessPaymentsController,
  readBusinessPaymentProofController,
  rejectBusinessPaymentController,
  uploadBusinessPaymentProofController,
} from './payments.controller.js';
import {
  expenseListSchema,
  expenseSchema,
  businessPaymentsSummaryQuerySchema,
  createBusinessPaymentSchema,
  listBusinessPaymentsQuerySchema,
  paymentIdParamsSchema,
  paymentProofParamsSchema,
  rejectBusinessPaymentSchema,
} from './payments.schemas.js';

export const paymentsRouter = Router();

paymentsRouter.use(authenticate, requirePermission('finance.read'));

paymentsRouter.get('/expenses', validate({ query: expenseListSchema }), expensesController);
paymentsRouter.post(
  '/expenses',
  requirePermission('finance.manage'),
  requireWritableSubscription,
  requireFeatureIfSubscribed('manualPayments'),
  validate({ body: expenseSchema }),
  recordExpenseController,
);
paymentsRouter.post(
  '/expenses/:id/void',
  requirePermission('finance.manage'),
  requireWritableSubscription,
  requireFeatureIfSubscribed('manualPayments'),
  validate({ params: paymentIdParamsSchema, body: rejectBusinessPaymentSchema }),
  voidExpenseController,
);
paymentsRouter.get(
  '/',
  validate({ query: listBusinessPaymentsQuerySchema }),
  listBusinessPaymentsController,
);

paymentsRouter.get(
  '/summary',
  validate({ query: businessPaymentsSummaryQuerySchema }),
  getBusinessPaymentsSummaryController,
);

paymentsRouter.post(
  '/',
  requirePermission('finance.manage'),
  requireWritableSubscription,
  requireFeatureIfSubscribed('manualPayments'),
  validate({ body: createBusinessPaymentSchema }),
  createBusinessPaymentController,
);

paymentsRouter.post(
  '/:id/confirm',
  requirePermission('finance.manage'),
  requireWritableSubscription,
  requireFeatureIfSubscribed('manualPayments'),
  validate({ params: paymentIdParamsSchema }),
  confirmBusinessPaymentController,
);

paymentsRouter.post(
  '/:id/reject',
  requirePermission('finance.manage'),
  requireWritableSubscription,
  requireFeatureIfSubscribed('manualPayments'),
  validate({ params: paymentIdParamsSchema, body: rejectBusinessPaymentSchema }),
  rejectBusinessPaymentController,
);

paymentsRouter.post(
  '/:id/proofs',
  requirePermission('finance.manage'),
  requireWritableSubscription,
  requireFeatureIfSubscribed('manualPayments'),
  createRateLimiter({ windowMs: 60_000, limit: 20 }),
  validate({ params: paymentIdParamsSchema }),
  raw({ type: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'], limit: '5mb' }),
  uploadBusinessPaymentProofController,
);

paymentsRouter.get(
  '/:id/proofs/:proofId',
  validate({ params: paymentProofParamsSchema }),
  readBusinessPaymentProofController,
);
