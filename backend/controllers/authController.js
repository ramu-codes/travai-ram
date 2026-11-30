/**
 * File: controllers/authController.js
 * Purpose: Registers users, creates JWT sessions and manages the current profile.
 * Used by: routes/authRoutes.js.
 * Flow: React AuthContext -> auth route -> controller -> User -> MongoDB.
 * Security: Passwords use bcrypt and responses never include password hashes.
 */
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const userResponse = require('../utils/userResponse');
const { validateRegistration, validateLogin, validateProfile } = require('../validators/authValidators');

function createToken(userId) {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new AppError(500, 'JWT_SECRET must contain at least 32 characters.');
  }
  return jwt.sign({}, process.env.JWT_SECRET, { algorithm: 'HS256', subject: String(userId), expiresIn: '7d', issuer: 'travai-api' });
}

async function register(req, res) {
  const input = validateRegistration(req.body);
  const existingUser = await User.findOne({ email: input.email }).lean();
  if (existingUser) throw new AppError(409, 'An account already exists for this email.');

  const password = await bcrypt.hash(input.password, 12);
  const user = await User.create({ ...input, password });
  res.status(201).json({ user: userResponse(user), token: createToken(user._id) });
}

async function login(req, res) {
  const input = validateLogin(req.body);
  const user = await User.findOne({ email: input.email }).select('+password');
  const validPassword = user ? await bcrypt.compare(input.password, user.password) : false;
  if (!validPassword) throw new AppError(401, 'Email or password is incorrect.');
  res.json({ user: userResponse(user), token: createToken(user._id) });
}

async function getProfile(req, res) {
  res.json({ user: userResponse(req.user) });
}

async function updateProfile(req, res) {
  const update = validateProfile(req.body);
  const user = await User.findByIdAndUpdate(req.user._id, update, { new: true, runValidators: true });
  res.json({ user: userResponse(user) });
}

async function updateSettings(req, res) {
  const settings = {
    notifications: Boolean(req.body.notifications),
    emailUpdates: Boolean(req.body.emailUpdates),
  };
  const user = await User.findByIdAndUpdate(req.user._id, { settings }, { new: true, runValidators: true });
  res.json({ user: userResponse(user) });
}

module.exports = { register, login, getProfile, updateProfile, updateSettings };
