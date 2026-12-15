import type { Response } from 'express';
import type { SerializedPaymentProofDownload } from './payment-proof.service.js';
export function decodeProofFileNameHeader(rawHeader: unknown): string | undefined {
  if (typeof rawHeader !== 'string' || !rawHeader.trim()) return undefined;
  try {
    return decodeURIComponent(rawHeader);
  } catch {
    return rawHeader;
  }
}

export function sendProofDownloadResponse(
  res: Response,
  file: SerializedPaymentProofDownload,
): void {
  res.setHeader('Content-Type', file.mime);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(file.fileName)}"`);
  res.status(200).send(file.data);
}
