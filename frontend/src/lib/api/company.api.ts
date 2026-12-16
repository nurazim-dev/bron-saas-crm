import { apiClient } from '@/lib/api/client';
import { useAuthStore } from '@/stores/auth.store';
import type {
  ApiSuccessEnvelope,
  BusinessType,
  CompanyCapabilitiesDto,
  CompanyDto,
  LocaleCode,
  ReminderMode,
} from '@/types/api';

export interface UpdateCompanyPayload {
  name?: string;
  businessType?: BusinessType;
  phone?: string | null;
  address?: string | null;
  description?: string | null;
  brandColor?: string | null;
  customDomain?: string | null;
  instagramUrl?: string | null;
  timezone?: string;
  slug?: string;
  slotIntervalMin?: number;
  minLeadTimeMin?: number;
  maxAdvanceDays?: number;
  publicBookingEnabled?: boolean;
  clientCancelMinHours?: number;
  allowClientReschedule?: boolean;
  defaultLocale?: LocaleCode;
  reminderMode?: ReminderMode;
  remind24h?: boolean;
  remind2h?: boolean;
  paymentInstructions?: string | null;
  prepaymentHoldMin?: number;
}

export async function getCompanyCapabilities(): Promise<CompanyCapabilitiesDto> {
  const res =
    await apiClient.get<ApiSuccessEnvelope<CompanyCapabilitiesDto>>('/company/capabilities');
  return res.data.data;
}

export async function getCompany(): Promise<CompanyDto> {
  const res = await apiClient.get<ApiSuccessEnvelope<CompanyDto>>('/company');
  const company = res.data.data;
  useAuthStore.getState().setCompany(company);
  return company;
}

export async function updateCompany(payload: UpdateCompanyPayload): Promise<CompanyDto> {
  const res = await apiClient.patch<ApiSuccessEnvelope<CompanyDto>>('/company', payload);
  const company = res.data.data;
  useAuthStore.getState().setCompany(company);
  return company;
}

export interface BranchDetails {
  name: string;
  address: string | null;
  phone: string | null;
  timezone: string;
}
export interface Branch extends BranchDetails {
  scheduleVersion: number;
  hours: BranchInterval[];
  closedDates: string[];
  staff: { userId: string }[];
  services: { serviceId: string }[];
  id: string;
  isPrimary: boolean;
}
const branchPath = '/company/branches';
export async function loadBranches() {
  return (await apiClient.get<ApiSuccessEnvelope<Branch[]>>(branchPath)).data.data;
}
export async function saveBranch(input: BranchDetails, id?: string) {
  const result = id
    ? await apiClient.put<ApiSuccessEnvelope<Branch>>(branchPath + '/' + id, input)
    : await apiClient.post<ApiSuccessEnvelope<Branch>>(branchPath, input);
  return result.data.data;
}
export async function archiveBranch(id: string) {
  await apiClient.delete(branchPath + '/' + id);
}

export async function assignBranchStaff(branchId: string, userId: string, assigned: boolean) {
  await apiClient.put(branchPath + '/' + branchId + '/staff', { userId, assigned });
}

export async function assignBranchService(branchId: string, serviceId: string, assigned: boolean) {
  await apiClient.put(branchPath + '/' + branchId + '/services', { serviceId, assigned });
}

export interface BranchInterval {
  dayOfWeek: number;
  startMin: number;
  endMin: number;
}
export async function saveBranchSchedule(
  id: string,
  version: number,
  hours: BranchInterval[],
  closedDates: string[],
) {
  const res = await apiClient.put<ApiSuccessEnvelope<Branch>>(branchPath + '/' + id + '/schedule', {
    version,
    hours,
    closedDates,
  });
  return res.data.data;
}
