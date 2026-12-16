export class ProviderDeliveryError extends Error {
  readonly isPermanent: boolean;
  readonly code: string | undefined;

  constructor(message: string, isPermanent: boolean, code?: string) {
    super(message);
    this.name = 'ProviderDeliveryError';
    this.isPermanent = isPermanent;
    this.code = code;
  }
}

export function maskPhone(phone: string): string {
  const trimmed = phone.trim();
  if (trimmed.length <= 4) {
    return '***';
  }
  const prefix = trimmed.slice(0, 4);
  const suffix = trimmed.slice(-3);
  return `${prefix}*****${suffix}`;
}

export function maskEmail(email: string): string {
  const trimmed = email.trim();
  const atIndex = trimmed.indexOf('@');
  if (atIndex <= 1) {
    return '***';
  }
  const local = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex + 1);
  return `${local.slice(0, 2)}***@${domain}`;
}

const SAFE_DIAGNOSTICS = new Set([
  'DELIVERY_UNKNOWN',
  'DELIVERY_FAILED',
  'INVALID_RECIPIENT',
  'PROVIDER_OFF',
  'TELEGRAM_NOT_CONFIGURED',
  'UNKNOWN_TEMPLATE_KIND',
  'PROVIDER_NOT_CONFIGURED',
  'MISSING_APPOINTMENT',
  'APPOINTMENT_NOT_SCHEDULED',
  'COMPANY_UNAVAILABLE',
  'REMINDER_MODE_CHANGED',
  'COMPANY_LOCKED',
  'FEATURE_NOT_IN_PLAN',
  'PLAN_LIMIT',
  'EENVELOPE',
  'ECONNECTION',
  'ETIMEDOUT',
  'ECONNREFUSED',
  'ESOCKET',
]);

export function safeDeliveryDiagnostic(value: string | undefined): string {
  if (value && (SAFE_DIAGNOSTICS.has(value) || /^(TG|SMTP)_[45][0-9]{2}$/.test(value)))
    return value;
  return 'DELIVERY_FAILED';
}

export function classifyProviderError(err: unknown): { isPermanent: boolean; diagnostic: string } {
  if (err instanceof ProviderDeliveryError) {
    return { isPermanent: err.isPermanent, diagnostic: safeDeliveryDiagnostic(err.code) };
  }
  if (typeof err === 'object' && err !== null) {
    const { code, responseCode } = err as Record<string, unknown>;
    const diagnostic = typeof code === 'string' ? safeDeliveryDiagnostic(code) : 'DELIVERY_FAILED';
    return {
      isPermanent:
        code === 'EENVELOPE' &&
        !(typeof responseCode === 'number' && responseCode >= 500 && responseCode < 600),
      diagnostic:
        diagnostic === 'DELIVERY_FAILED' && typeof responseCode === 'number'
          ? safeDeliveryDiagnostic('SMTP_' + String(responseCode))
          : diagnostic,
    };
  }
  return { isPermanent: false, diagnostic: 'DELIVERY_FAILED' };
}
