/**
 * File: tests/geminiService.test.js
 * Purpose: Verifies AI response normalization without making a network request.
 * Used by: npm test through Node's built-in test runner.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizePlan } = require('../services/geminiService');

test('normalizePlan preserves the requested itinerary length and adds a disclaimer', () => {
  const plan = normalizePlan({
    summary: 'A compact trip.',
    itinerary: [
      { title: 'Arrival', morning: 'Travel', afternoon: 'Check in', evening: 'Walk', estimatedCost: 1200 },
      { title: 'Explore', morning: 'Museum', afternoon: 'Market', evening: 'Dinner', estimatedCost: 1800 },
    ],
  }, 2);
  assert.equal(plan.itinerary.length, 2);
  assert.match(plan.disclaimer, /AI-generated/);
});
