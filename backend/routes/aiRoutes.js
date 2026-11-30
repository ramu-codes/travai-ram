/**
 * File: routes/aiRoutes.js
 * Purpose: Exposes the guest-accessible, rate-limited AI planner.
 * Endpoint: POST /api/ai/plans with validated preferences.
 */
const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const { aiLimiter } = require('../middleware/rateLimiters');
const { createPlan } = require('../controllers/plannerController');

const router = express.Router();
router.post('/plans', aiLimiter, asyncHandler(createPlan));
router.post('/generate-itinerary', aiLimiter, asyncHandler(createPlan));

module.exports = router;
