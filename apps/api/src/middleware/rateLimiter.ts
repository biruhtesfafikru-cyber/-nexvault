import rateLimit from 'express-rate-limit';
import { fail } from '@nexvault/shared';

// Global limiter: generous, protects against abuse.
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) =>
    res.status(429).json(fail('RATE_LIMITED', 'Too many requests, please try again later.')),
});

// Strict limiter for auth endpoints (login/register/refresh).
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) =>
    res.status(429).json(fail('RATE_LIMITED', 'Too many authentication attempts, slow down.')),
});
