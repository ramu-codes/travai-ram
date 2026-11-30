/**
 * File: models/Place.js
 * Purpose: Defines editable destination content used by public discovery routes.
 * Used by: Destination, state, blog and admin modules.
 * Data quality: Ratings/costs have no fabricated defaults; editors must supply them.
 */
const mongoose = require('mongoose');

const PlaceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, unique: true },
  city: { type: String, trim: true },
  state: { type: String, required: true },
  description: { type: String },
  tagline: { type: String },

  // Media
  images: [{ type: String }],        // Legacy field
  gallery: [{ type: String }],       // New: up to 10 photos/videos per city
  youtube: { type: String },
  youtubeVideos: [{ type: String }], // Array for multiple videos

  // Admin Control
  showOnHomepage: { type: Boolean, default: false },
  blogs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Blog' }],

  // Meta tags for AI Matching and Filtering
  budgetTier: { type: String, enum: ['Budget', 'Medium', 'Luxury'], default: 'Medium' },
  season: [{ type: String }],
  categories: [{ type: String }],    // e.g. 'beaches', 'mountains'
  category: { type: String, default: 'Place' }, // Place, Accommodation, Activity, Food, Shop, Hidden Gem
  tags: [{ type: String }],
  travellerTypes: [{ type: String }],
  activities: [{ type: String }],
  isTrending: { type: Boolean, default: false },
  weekendGetaway: { type: Boolean, default: false },

  // Display Info
  rating: { type: Number, min: 0, max: 5 },
  estimatedCost: { type: String },
  durationNeeded: { type: String },
  bestTime: { type: String },
  safetyRating: { type: String },
  avgCost: { type: String },
  dailyBudget: {
    min: { type: Number, min: 0 },
    max: { type: Number, min: 0 },
    currency: { type: String, default: 'INR' },
    note: { type: String }
  },
  nearestAirport: { type: String },
  nearestRailway: { type: String },
  weather: { type: String },
  coordinates: { lat: { type: Number }, lng: { type: Number } },

  // Detailed Content
  attractions: [{
    name: { type: String },
    fee: { type: String },
    timing: { type: String },
    description: { type: String },
    location: { type: String },
    duration: { type: String },
    bestTime: { type: String },
    image: { type: String },
    mapUrl: { type: String },
    tips: [{ type: String }]
  }],
  hotels: [{
    name: { type: String },
    price: { type: String },
    rating: { type: Number },
    tier: { type: String }
  }],
  foods: [{
    name: { type: String },
    price: { type: String },
    veg: { type: Boolean },
    famous: { type: String }
  }],
  transport: [{
    type: { type: String },
    from: { type: String },
    cost: { type: String },
    time: { type: String }
  }],
  culture: [{ type: String }],
  tips: [{ type: String }],
  sources: [{
    label: { type: String, required: true },
    url: { type: String, required: true },
    lastVerifiedAt: { type: Date }
  }],
  lastVerifiedAt: { type: Date },

  // Status
  status: { type: String, enum: ['Published', 'Draft'], default: 'Draft' },

  reviews: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number },
    comment: { type: String },
    date: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

// Auto-generate slug from name
PlaceSchema.pre('validate', function () {
  if (this.name && !this.slug) {
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
});

module.exports = mongoose.model('Place', PlaceSchema);
