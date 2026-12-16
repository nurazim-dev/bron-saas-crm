import { Router } from 'express';
import { authenticate, getAuthActor } from '../../middleware/authenticate.js';
import { requireFeature } from '../../middleware/billing.js';
import { requirePermission } from '../../middleware/require-role.js';
import { getValidatedQuery, validate } from '../../middleware/validate.js';
import {
  type AnalyticsRangeQuery,
  analyticsRangeQuerySchema,
  type AnalyticsTimeseriesQuery,
  analyticsTimeseriesQuerySchema,
} from './analytics.schemas.js';
import { type ExportClientsQuery, exportClientsQuerySchema } from '../clients/clients.schemas.js';
import { exportClientsCsv } from '../clients/clients.service.js';
import {
  exportAppointmentsCsv,
  exportPaymentsCsv,
  getAnalyticsCrm,
  getAnalyticsHeatmap,
  getAnalyticsMasters,
  getAnalyticsServices,
  getAnalyticsSummary,
  getAnalyticsTimeseries,
} from './analytics.service.js';

export const analyticsRouter = Router();
analyticsRouter.use(authenticate);

// MASTER own summary (ungated by featureAnalytics, forced to actor.userId)
analyticsRouter.get(
  '/me/summary',
  requirePermission('reports.personal'),
  validate({ query: analyticsRangeQuerySchema }),
  async (req, res) => {
    const actor = getAuthActor(req);
    const query = getValidatedQuery<AnalyticsRangeQuery>(req);
    const data = await getAnalyticsSummary(actor.companyId, {
      ...query,
      masterId: actor.userId,
    });
    res.status(200).json({ data });
  },
);

analyticsRouter.get(
  '/summary',
  requirePermission('reports.read'),
  requireFeature('analytics'),
  validate({ query: analyticsRangeQuerySchema }),
  async (req, res) => {
    const actor = getAuthActor(req);
    const query = getValidatedQuery<AnalyticsRangeQuery>(req);
    const data = await getAnalyticsSummary(actor.companyId, query);
    res.status(200).json({ data });
  },
);

analyticsRouter.get(
  '/timeseries',
  requirePermission('reports.read'),
  requireFeature('analytics'),
  validate({ query: analyticsTimeseriesQuerySchema }),
  async (req, res) => {
    const actor = getAuthActor(req);
    const query = getValidatedQuery<AnalyticsTimeseriesQuery>(req);
    const data = await getAnalyticsTimeseries(actor.companyId, query);
    res.status(200).json({ data });
  },
);

analyticsRouter.get(
  '/services',
  requirePermission('reports.read'),
  requireFeature('analytics'),
  validate({ query: analyticsRangeQuerySchema }),
  async (req, res) => {
    const actor = getAuthActor(req);
    const query = getValidatedQuery<AnalyticsRangeQuery>(req);
    const data = await getAnalyticsServices(actor.companyId, query);
    res.status(200).json({ data });
  },
);

analyticsRouter.get(
  '/masters',
  requirePermission('reports.read'),
  requireFeature('analytics'),
  validate({ query: analyticsRangeQuerySchema }),
  async (req, res) => {
    const actor = getAuthActor(req);
    const query = getValidatedQuery<AnalyticsRangeQuery>(req);
    const data = await getAnalyticsMasters(actor.companyId, query);
    res.status(200).json({ data });
  },
);

analyticsRouter.get(
  '/heatmap',
  requirePermission('reports.read'),
  requireFeature('analytics'),
  validate({ query: analyticsRangeQuerySchema }),
  async (req, res) => {
    const actor = getAuthActor(req);
    const query = getValidatedQuery<AnalyticsRangeQuery>(req);
    const data = await getAnalyticsHeatmap(actor.companyId, query);
    res.status(200).json({ data });
  },
);

analyticsRouter.get(
  '/crm',
  requirePermission('reports.read'),
  requireFeature('analytics'),
  validate({ query: analyticsRangeQuerySchema }),
  async (req, res) => {
    const actor = getAuthActor(req);
    const query = getValidatedQuery<AnalyticsRangeQuery>(req);
    const data = await getAnalyticsCrm(actor.companyId, query);
    res.status(200).json({ data });
  },
);

export const exportRouter = Router();
exportRouter.use(authenticate);

exportRouter.get(
  '/appointments.csv',
  requirePermission('reports.export'),
  validate({ query: analyticsRangeQuerySchema }),
  async (req, res) => {
    const actor = getAuthActor(req);
    const query = getValidatedQuery<AnalyticsRangeQuery>(req);
    const csv = await exportAppointmentsCsv(actor.companyId, query);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="appointments-${query.from}-to-${query.to}.csv"`,
    );
    res.status(200).send(csv);
  },
);

exportRouter.get(
  '/clients.csv',
  requirePermission('reports.export'),
  validate({ query: exportClientsQuerySchema }),
  async (req, res) => {
    const actor = getAuthActor(req);
    const query = getValidatedQuery<ExportClientsQuery>(req);
    const csv = await exportClientsCsv(actor, query);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="clients.csv"');
    res.status(200).send(csv);
  },
);

exportRouter.get(
  '/payments.csv',
  requirePermission('reports.export'),
  requireFeature('analytics'),
  validate({ query: analyticsRangeQuerySchema }),
  async (req, res) => {
    const actor = getAuthActor(req);
    const query = getValidatedQuery<AnalyticsRangeQuery>(req);
    const csv = await exportPaymentsCsv(actor.companyId, query);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="payments-${query.from}-to-${query.to}.csv"`,
    );
    res.status(200).send(csv);
  },
);
