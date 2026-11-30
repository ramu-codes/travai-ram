/**
 * File: routes/authRoutes.js
 * Purpose: Maps authentication/profile endpoints to controllers and middleware.
 * Endpoints: POST /register, POST /login, GET/PUT /profile, PUT /settings.
 */
const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/authMiddleware');
const { authLimiter } = require('../middleware/rateLimiters');
const controller = require('../controllers/authController');

const router = express.Router();
router.post('/register', authLimiter, asyncHandler(controller.register));
router.post('/login', authLimiter, asyncHandler(controller.login));
router.get('/profile', requireAuth, asyncHandler(controller.getProfile));
router.put('/profile', requireAuth, asyncHandler(controller.updateProfile));
router.put('/settings', requireAuth, asyncHandler(controller.updateSettings));

module.exports = router;
