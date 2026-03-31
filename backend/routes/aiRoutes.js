const express = require('express');
const router = express.Router();

const { requireAuth } = require('../middleware/authMiddleware');
const City = require('../models/Place');
const AIChatHistory = require('../models/AIChatHistory');

// Placeholder for Gemini AI integration
// In production: import { GoogleGenerativeAI } from '@google/generative-ai';

router.post('/generate-itinerary', async (req, res) => {
  try {
    const { destination, days, budget, travelType, interests } = req.body;

    // Mock AI response — replace with actual Gemini 2.0 Flash call
    const itinerary = {
      destination,
      totalDays: days,
      estimatedBudget: budget,
      travelType,
      plan: Array.from({ length: days }, (_, i) => ({
        day: i + 1,
        title: `Day ${i + 1} — Explore ${destination}`,
        morning: { activity: 'Visit local attractions', cost: '₹500' },
        afternoon: { activity: 'Local cuisine experience', cost: '₹800' },
        evening: { activity: 'Evening leisure / sunset point', cost: '₹300' },
        accommodation: { name: 'Recommended Stay', cost: '₹2,000' },
      })),
      budgetBreakdown: {
        accommodation: '40%',
        food: '25%',
        transport: '20%',
        activities: '15%',
      },
      travelTips: [
        'Carry light clothing suitable for the weather',
        'Book trains/buses in advance to save money',
        'Try local street food for authentic experience',
        'Keep digital copies of all documents',
      ],
      foodRecommendations: [
        { name: 'Local Thali', price: '₹150-300', reason: 'Best way to taste everything' },
        { name: 'Street Snacks', price: '₹50-100', reason: 'Affordable and delicious' },
      ],
    };

    res.json({ success: true, itinerary });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// AI-powered search intent detection
router.post('/search-intent', async (req, res) => {
  try {
    const { query } = req.body;

    // Mock intent detection — replace with Gemini call
    const intent = {
      type: 'place_search',
      extractedFilters: {
        budget: query.toLowerCase().includes('budget') ? 'low' : null,
        season: query.toLowerCase().includes('winter') ? 'winter' : null,
        category: query.toLowerCase().includes('beach') ? 'beaches' : null,
      },
      suggestions: [
        { type: 'place', name: 'Goa Beach', relevance: 0.95 },
        { type: 'state', name: 'Kerala', relevance: 0.82 },
        { type: 'blog', name: 'Top Budget Destinations', relevance: 0.78 },
      ],
    };

    res.json({ success: true, intent });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// AI food recommendations for a place
router.post('/food-recommendations', async (req, res) => {
  try {
    const { placeId, isVeg, budget } = req.body;

    // Mock — replace with Gemini call
    const foods = [
      { name: 'Local Thali', price: '₹200', isVeg: true, reason: 'Perfect for your budget' },
      { name: 'Street Chaat', price: '₹50', isVeg: true, reason: 'Must-try local flavour' },
    ];

    res.json({ success: true, foods });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

function normalizeTokens(list) {
  return (list || [])
    .filter(Boolean)
    .map((s) => String(s).trim().toLowerCase());
}

function buildCityRecommendations(city, user) {
  const prefs = user?.preferences || {};
  const interests = normalizeTokens(prefs.interests);
  const seasons = normalizeTokens(prefs.season);
  const travelType = prefs.travelType ? String(prefs.travelType).trim().toLowerCase() : '';

  const cityTags = normalizeTokens(city.tags);
  const tagSet = new Set(cityTags);
  const prefSet = new Set([...interests, ...seasons, travelType].filter(Boolean));

  const overlapCount = [...prefSet].filter((t) => tagSet.has(t)).length;

  const categories = city.categories || [];
  const places = city.places || [];

  // Score categories by: overlap of city tags with prefs, plus how many places match prefs tags.
  const categoryScores = categories.map((cat) => {
    const catLower = cat.toLowerCase();
    const placeMatches = places
      .filter((p) => String(p.category || '').toLowerCase() === catLower)
      .reduce((acc, p) => {
        const pt = normalizeTokens(p.tags);
        const pPrefHits = pt.filter((t) => prefSet.has(t)).length;
        return acc + pPrefHits;
      }, 0);

    const catPrefHit = prefSet.has(catLower) ? 1 : 0;
    const score = overlapCount * 2 + catPrefHit + placeMatches;

    const reasonParts = [];
    if (overlapCount > 0) reasonParts.push(`Your preferences match ${overlapCount} travel keywords in this city.`);
    if (placeMatches > 0) reasonParts.push(`We found ${placeMatches} place signals under “${cat}”.`);
    if (reasonParts.length === 0) reasonParts.push('Recommended based on your onboarding preferences.');

    return { category: cat, score, reason: reasonParts.join(' ') };
  });

  categoryScores.sort((a, b) => b.score - a.score);
  const topCategories = categoryScores.slice(0, 4);

  // Pick top places from top categories, scoring by place tags overlap.
  const scoredPlaces = places.map((p) => {
    const pt = normalizeTokens(p.tags);
    const placeHits = pt.filter((t) => prefSet.has(t)).length + (prefSet.has(String(p.category || '').toLowerCase()) ? 1 : 0);
    const catBoost = topCategories.some((c) => c.category.toLowerCase() === String(p.category || '').toLowerCase()) ? 1 : 0;
    return { place: p, score: placeHits + catBoost };
  });

  scoredPlaces.sort((a, b) => b.score - a.score);
  const topPlaces = scoredPlaces.slice(0, 6).map((x) => {
    const hits = x.score - (topCategories.some((c) => c.category.toLowerCase() === String(x.place.category || '').toLowerCase()) ? 1 : 0);
    const reason = hits > 0 ? 'Matches your interests and saved preferences.' : 'Good fit for your travel style.';
    return { ...x.place, reason };
  });

  return {
    overlapCount,
    categories: topCategories,
    places: topPlaces,
  };
}

// POST /api/ai/city-recommendations
router.post('/city-recommendations', requireAuth, async (req, res) => {
  try {
    const { cityId, limit = 6 } = req.body || {};
    if (!cityId) return res.status(400).json({ message: 'cityId is required' });

    const city = await City.findById(cityId);
    if (!city || city.status !== 'Published') return res.status(404).json({ message: 'City not found' });

    const recs = buildCityRecommendations(city, req.user);

    // limit places
    const trimmed = {
      ...recs,
      places: (recs.places || []).slice(0, Math.max(parseInt(limit, 10) || 6, 1)),
    };

    res.json({ success: true, recommendations: trimmed });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/ai/city-chat
router.post('/city-chat', requireAuth, async (req, res) => {
  try {
    const { cityId, message } = req.body || {};
    if (!cityId || !message) return res.status(400).json({ message: 'cityId and message are required' });

    const city = await City.findById(cityId);
    if (!city || city.status !== 'Published') return res.status(404).json({ message: 'City not found' });

    const history = await AIChatHistory.findOne({ user: req.user._id, city: cityId });

    const reply = (() => {
      const recs = buildCityRecommendations(city, req.user);
      const topCat = recs.categories[0]?.category;
      const topPlaces = recs.places.slice(0, 3).map((p) => p.name);

      const m = String(message).toLowerCase();
      if (m.includes('budget') || m.includes('cost')) {
        return `For a budget-friendly feel in ${city.name}, focus on “${topCat || 'Food'}” and explore: ${topPlaces.join(', ')}.`;
      }
      if (m.includes('food') || m.includes('eat')) {
        return `If you’re craving food in ${city.name}, check “${topCat || 'food'}” and start with: ${topPlaces.join(', ')}.`;
      }
      return `Based on your preferences, ${city.name} is a great match. I recommend “${topCat || 'Accommodation'}” and these top picks: ${topPlaces.join(', ')}.`;
    })();

    if (!history) {
      const created = await AIChatHistory.create({
        user: req.user._id,
        city: cityId,
        messages: [
          { role: 'user', text: String(message) },
          { role: 'assistant', text: reply },
        ],
      });
      return res.json({ success: true, reply, historyId: created._id });
    }

    history.messages.push({ role: 'user', text: String(message) });
    history.messages.push({ role: 'assistant', text: reply });
    await history.save();

    res.json({ success: true, reply, historyId: history._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
