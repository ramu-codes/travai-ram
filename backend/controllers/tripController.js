/**
 * File: controllers/tripController.js
 * Purpose: Performs owner-scoped saved-trip and favourite operations.
 * Used by: routes/tripRoutes.js after requireAuth.
 * Security: Every query includes req.user._id to prevent cross-account access.
 */
const mongoose = require('mongoose');
const Trip = require('../models/Trip');
const Favourite = require('../models/Favourite');
const Place = require('../models/Place');
const AppError = require('../utils/AppError');
const { validatePlannerInput } = require('../validators/plannerValidators');
const { normalizePlan } = require('../services/geminiService');

async function listTrips(req, res) {
  const items = await Trip.find({ user: req.user._id }).sort({ updatedAt: -1 }).lean();
  res.json({ items });
}

async function saveTrip(req, res) {
  const preferences = validatePlannerInput(req.body.preferences || {});
  const plan = normalizePlan(req.body.plan || {}, preferences.days);
  const title = typeof req.body.title === 'string' && req.body.title.trim()
    ? req.body.title.trim().slice(0, 140)
    : `${preferences.destination || 'India'} · ${preferences.days} days`;
  const trip = await Trip.create({ user: req.user._id, title, preferences, plan });
  res.status(201).json({ item: trip });
}

async function deleteTrip(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) throw new AppError(404, 'Trip not found.');
  const trip = await Trip.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!trip) throw new AppError(404, 'Trip not found.');
  res.status(204).end();
}

async function listFavourites(req, res) {
  const items = await Favourite.find({ user: req.user._id }).sort({ createdAt: -1 }).populate('place').lean();
  res.json({ items: items.map((item) => item.place).filter(Boolean) });
}

async function addFavourite(req, res) {
  if (!mongoose.isValidObjectId(req.params.placeId)) throw new AppError(404, 'Destination not found.');
  const place = await Place.findOne({ _id: req.params.placeId, status: 'Published' }).lean();
  if (!place) throw new AppError(404, 'Destination not found.');
  await Favourite.updateOne({ user: req.user._id, place: place._id }, { $setOnInsert: { user: req.user._id, place: place._id } }, { upsert: true });
  res.status(201).json({ item: place });
}

async function removeFavourite(req, res) {
  await Favourite.deleteOne({ user: req.user._id, place: req.params.placeId });
  res.status(204).end();
}

module.exports = { listTrips, saveTrip, deleteTrip, listFavourites, addFavourite, removeFavourite };
