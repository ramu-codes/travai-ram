/**
 * File: validators/plannerValidators.js
 * Purpose: Validates and bounds public AI-planner input before prompting Gemini.
 * Used by: plannerController.js and geminiService.js.
 * Security: Limits prompt size and prevents arbitrary client prompt injection.
 */
const AppError = require('../utils/AppError');

function text(value, max = 100) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function numberInRange(value, min, max, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number >= min && number <= max ? number : fallback;
}

function validatePlannerInput(body) {
  const startingLocation = text(body.startingLocation, 100);
  const destination = text(body.destination, 100);
  const days = numberInRange(body.days, 1, 30, null);
  const travellers = numberInRange(body.travellers, 1, 20, null);
  const budget = numberInRange(body.budget, 1000, 10000000, null);
  const interests = Array.isArray(body.interests)
    ? body.interests.map((item) => text(item, 40)).filter(Boolean).slice(0, 10)
    : [];
  const environment = text(body.environment, 40);
  const travelStyle = text(body.travelStyle, 40);
  const transport = text(body.transport, 40);

  if (!startingLocation || !days || !travellers || !budget) {
    throw new AppError(400, 'Starting location, days, travellers and a valid budget are required.');
  }

  return { startingLocation, destination, days, travellers, budget, interests, environment, travelStyle, transport };
}

module.exports = { validatePlannerInput };
