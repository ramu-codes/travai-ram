/**
 * File: controllers/plannerController.js
 * Purpose: Validates guest planner requests and returns a structured Gemini plan.
 * Used by: routes/aiRoutes.js POST /api/ai/plans.
 */
const { validatePlannerInput } = require('../validators/plannerValidators');
const { generateTravelPlan } = require('../services/geminiService');

async function createPlan(req, res) {
  const preferences = validatePlannerInput(req.body);
  const plan = await generateTravelPlan(preferences);
  res.json({ preferences, plan, generatedAt: new Date().toISOString() });
}

module.exports = { createPlan };
