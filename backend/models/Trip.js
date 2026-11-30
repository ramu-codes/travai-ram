/**
 * File: models/Trip.js
 * Purpose: Stores an authenticated user's validated AI itinerary.
 * Used by: tripController.js for owner-scoped CRUD operations.
 * Indexes: user + updatedAt supports the My Trips list efficiently.
 */
const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 140 },
  preferences: { type: mongoose.Schema.Types.Mixed, required: true },
  plan: { type: mongoose.Schema.Types.Mixed, required: true },
}, { timestamps: true });

TripSchema.index({ user: 1, updatedAt: -1 });

module.exports = mongoose.model('Trip', TripSchema);
