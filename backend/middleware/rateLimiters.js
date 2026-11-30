/**
 * File: middleware/rateLimiters.js
 * Purpose: Applies bounded, instance-local request limits to costly/sensitive routes.
 * Used by: Authentication and AI routes.
 * Limitation: MemoryStore is suitable for a single instance; distributed deployments
 * need a compatible shared store without adding Redis to this project.
 */
const { rateLimit } = require('express-rate-limit');

const response = { message: 'Too many requests. Please wait and try again.' };

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-8', legacyHeaders: false, message: response });
const aiLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 12, standardHeaders: 'draft-8', legacyHeaders: false, message: response });
const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-8', legacyHeaders: false, message: response });

module.exports = { authLimiter, aiLimiter, apiLimiter };
