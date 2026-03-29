const express = require('express');
const router = express.Router();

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

module.exports = router;
