/**
 * File: controllers/destinationController.js
 * Purpose: Serves published destination discovery and detail data.
 * Used by: routes/placeRoutes.js and the public Explore screens.
 * Performance: Uses lean queries, bounded pagination and indexed filters.
 */
const mongoose = require('mongoose');
const Place = require('../models/Place');
const AppError = require('../utils/AppError');

function escapeRegex(value = '') {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function listDestinations(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(24, Math.max(1, Number(req.query.limit) || 12));
  const filter = { status: 'Published' };
  if (req.query.state) filter.state = req.query.state.slice(0, 80);
  if (req.query.category) filter.categories = req.query.category.slice(0, 40);
  if (req.query.budget) filter.budgetTier = req.query.budget.slice(0, 30);
  if (req.query.search) {
    const pattern = new RegExp(escapeRegex(req.query.search.slice(0, 80)), 'i');
    filter.$or = [{ name: pattern }, { state: pattern }, { description: pattern }, { tags: pattern }];
  }
  if (req.query.showOnHomepage === 'true') filter.showOnHomepage = true;

  const sort = req.query.sort === 'name' ? { name: 1 } : req.query.sort === 'state' ? { state: 1, name: 1 } : { showOnHomepage: -1, updatedAt: -1 };
  const [items, total] = await Promise.all([
    Place.find(filter).select('-reviews').sort(sort).skip((page - 1) * limit).limit(limit).lean(),
    Place.countDocuments(filter),
  ]);
  res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}

async function getDestination(req, res) {
  const value = req.params.idOrSlug;
  const query = mongoose.isValidObjectId(value) ? { _id: value, status: 'Published' } : { slug: value, status: 'Published' };
  const place = await Place.findOne(query).select('-reviews').lean();
  if (!place) throw new AppError(404, 'Destination not found.');
  res.json({ item: place });
}

module.exports = { listDestinations, getDestination };
