/**
 * File: middleware/authMiddleware.js
 * Purpose: Verifies bearer JWTs and enforces administrator-only routes.
 * Used by: Profile, trip, favourite, upload and admin routes.
 * Security: Tokens are verified server-side and the current user is reloaded.
 */
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

const requireAuth = asyncHandler(async (req, res, next) => {
  const authorization = req.get('authorization') || '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  if (!token) throw new AppError(401, 'Authentication required.');

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    throw new AppError(401, 'Your session is invalid or has expired.');
  }

  const user = await User.findById(payload.sub).select('-password');
  if (!user) throw new AppError(401, 'The account for this session no longer exists.');
  req.user = user;
  next();
});

function requireAdmin(req, res, next) {
  requireAuth(req, res, (error) => {
    if (error) return next(error);
    if (!req.user.isAdmin) return next(new AppError(403, 'Administrator access required.'));
    next();
  });
}

module.exports = { requireAuth, requireAdmin };
