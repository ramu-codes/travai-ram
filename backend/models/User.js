/**
 * File: models/User.js
 * Purpose: Defines accounts, profile preferences and application settings.
 * Used by: Authentication middleware/controllers and owner-scoped resources.
 * Security: Password contains only a bcrypt hash and is excluded from normal reads.
 */
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  mobile: { type: String },
  password: { type: String, required: true, select: false },

  // Role
  isAdmin: { type: Boolean, default: false },

  preferences: {
    travelStyle: { type: String, maxlength: 30 },
    budget: { type: String, maxlength: 30 },
    interests: [{ type: String }],
  },

  // Settings
  settings: {
    notifications: { type: Boolean, default: true },
    emailUpdates: { type: Boolean, default: false }
  },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
