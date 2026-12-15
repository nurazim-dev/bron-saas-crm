import type { RequestHandler } from 'express';
import { extractAuditContext } from '../../lib/audit.js';
import { getAuthActor } from '../../middleware/authenticate.js';
import { getValidatedBody, getValidatedParams } from '../../middleware/validate.js';
import {
  replaceBranchSchedule,
  setBranchService,
  setBranchStaff,
  changeBranch,
  listBranches,
} from './branches.service.js';
import type { BranchInput, ScheduleInput } from './company.schemas.js';

export const branches: RequestHandler = async (req, res) => {
  res.json({ data: await listBranches(getAuthActor(req).companyId) });
};
export const createBranch: RequestHandler = async (req, res) => {
  const data = await changeBranch(
    getAuthActor(req),
    { action: 'create', input: getValidatedBody<BranchInput>(req) },
    extractAuditContext(req),
  );
  res.status(201).json({ data });
};
export const updateBranch: RequestHandler = async (req, res) => {
  const { id } = getValidatedParams<{ id: string }>(req);
  const data = await changeBranch(
    getAuthActor(req),
    { action: 'update', id, input: getValidatedBody<BranchInput>(req) },
    extractAuditContext(req),
  );
  res.json({ data });
};
export const archiveBranch: RequestHandler = async (req, res) => {
  const { id } = getValidatedParams<{ id: string }>(req);
  await changeBranch(getAuthActor(req), { action: 'archive', id }, extractAuditContext(req));
  res.status(204).end();
};

export const assignStaff: RequestHandler = async (req, res) => {
  const { id } = getValidatedParams<{ id: string }>(req);
  const { userId, assigned } = getValidatedBody<{ userId: string; assigned: boolean }>(req);
  await setBranchStaff(getAuthActor(req), id, userId, assigned, extractAuditContext(req));
  res.status(204).end();
};
export const assignService: RequestHandler = async (req, res) => {
  const { id } = getValidatedParams<{ id: string }>(req);
  const { serviceId, assigned } = getValidatedBody<{ serviceId: string; assigned: boolean }>(req);
  await setBranchService(getAuthActor(req), id, serviceId, assigned, extractAuditContext(req));
  res.status(204).end();
};

export const saveSchedule: RequestHandler = async (req, res) => {
  const { id } = getValidatedParams<{ id: string }>(req);
  const data = await replaceBranchSchedule(
    getAuthActor(req),
    id,
    getValidatedBody<ScheduleInput>(req),
    extractAuditContext(req),
  );
  res.json({ data });
};
