/**
 * File: models/Favourite.js
 * Purpose: Stores a user's saved destination references.
 * Used by: tripController.js and the Explore/Destination pages.
 * Indexes: The unique compound index prevents duplicate favourites.
 */
const mongoose = require('mongoose');

const FavouriteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  place: { type: mongoose.Schema.Types.ObjectId, ref: 'Place', required: true },
}, { timestamps: true });

FavouriteSchema.index({ user: 1, place: 1 }, { unique: true });

module.exports = mongoose.model('Favourite', FavouriteSchema);
