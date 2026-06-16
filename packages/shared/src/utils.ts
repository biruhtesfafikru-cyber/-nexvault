import { ApiResponse } from './types';

export function ok<T>(data: T, meta?: Record<string, unknown>): ApiResponse<T> {
  return { success: true, data, ...(meta ? { meta } : {}) };
}

export function fail(code: string, message: string, details?: unknown): ApiResponse<never> {
  return { success: false, error: { code, message, ...(details ? { details } : {}) } };
}

/** Format a number to a fixed number of decimals without trailing rounding surprises. */
export function formatDecimal(value: number | string, decimals = 8): string {
  const n = typeof value === 'string' ? Number(value) : value;
  if (Number.isNaN(n)) return '0';
  return n.toFixed(decimals);
}

/** Compact USD/price formatting for UI. */
export function formatPrice(value: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: value < 1 ? 6 : 2,
  }).format(value);
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max);
}

/** Pagination helper: normalize page/pageSize and compute skip. */
export function getPagination(page?: number, pageSize?: number, maxPageSize = 100) {
  const p = Math.max(1, Math.floor(page ?? 1));
  const size = clamp(Math.floor(pageSize ?? 20), 1, maxPageSize);
  return { page: p, pageSize: size, skip: (p - 1) * size, take: size };
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email);
}
