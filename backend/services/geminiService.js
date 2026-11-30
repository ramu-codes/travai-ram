/**
 * File: services/geminiService.js
 * Purpose: Builds a bounded travel-planning prompt, calls Gemini and validates JSON.
 * Used by: plannerController.js for public itinerary generation.
 * Input/Output: Validated preferences in; normalized plan out.
 * Security: The API key never leaves the backend and arbitrary prompts are not accepted.
 */
const AppError = require('../utils/AppError');

const ALLOWED_KEYS = ['summary', 'recommendedDestinations', 'budgetBreakdown', 'itinerary', 'transportation', 'accommodation', 'practicalAdvice', 'precautions'];

function buildPrompt(preferences) {
  return `You are TravAI, an India-focused travel planning assistant. Create a practical plan from the following validated preferences:\n${JSON.stringify(preferences)}\n\nReturn only JSON with this exact shape:\n{\n  "summary": "string",\n  "recommendedDestinations": [{"name":"string","state":"string","reason":"string"}],\n  "budgetBreakdown": [{"category":"string","amount":number,"note":"string"}],\n  "itinerary": [{"day":number,"title":"string","morning":"string","afternoon":"string","evening":"string","estimatedCost":number}],\n  "transportation": ["string"],\n  "accommodation": ["string"],\n  "practicalAdvice": ["string"],\n  "precautions": ["string"]\n}\nUse INR amounts. Do not claim availability, exact prices, guarantees, live weather, ratings or verified facts. Clearly frame uncertain details as estimates. Keep every string concise and generate exactly ${preferences.days} itinerary days.`;
}

function extractJson(rawText) {
  const cleaned = rawText.replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start < 0 || end <= start) throw new AppError(502, 'The AI service returned an unreadable response.');
  try {
    return JSON.parse(cleaned.slice(start, end + 1));
  } catch {
    throw new AppError(502, 'The AI service returned malformed travel data.');
  }
}

function boundedString(value, max = 500) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function stringList(value, maxItems = 8) {
  return Array.isArray(value) ? value.map((item) => boundedString(item, 300)).filter(Boolean).slice(0, maxItems) : [];
}

function normalizePlan(value, expectedDays) {
  if (!value || typeof value !== 'object') throw new AppError(502, 'The AI service returned an invalid travel plan.');
  const unknownKeys = Object.keys(value).filter((key) => !ALLOWED_KEYS.includes(key));
  if (unknownKeys.length > 8) throw new AppError(502, 'The AI service returned an unexpected response.');

  const itinerary = Array.isArray(value.itinerary)
    ? value.itinerary.slice(0, expectedDays).map((day, index) => ({
        day: index + 1,
        title: boundedString(day?.title, 120) || `Day ${index + 1}`,
        morning: boundedString(day?.morning, 400),
        afternoon: boundedString(day?.afternoon, 400),
        evening: boundedString(day?.evening, 400),
        estimatedCost: Math.max(0, Number(day?.estimatedCost) || 0),
      }))
    : [];
  if (itinerary.length !== expectedDays) throw new AppError(502, 'The AI service returned an incomplete itinerary.');

  return {
    summary: boundedString(value.summary, 800),
    recommendedDestinations: Array.isArray(value.recommendedDestinations)
      ? value.recommendedDestinations.slice(0, 5).map((item) => ({ name: boundedString(item?.name, 100), state: boundedString(item?.state, 100), reason: boundedString(item?.reason, 400) })).filter((item) => item.name)
      : [],
    budgetBreakdown: Array.isArray(value.budgetBreakdown)
      ? value.budgetBreakdown.slice(0, 10).map((item) => ({ category: boundedString(item?.category, 80), amount: Math.max(0, Number(item?.amount) || 0), note: boundedString(item?.note, 240) })).filter((item) => item.category)
      : [],
    itinerary,
    transportation: stringList(value.transportation),
    accommodation: stringList(value.accommodation),
    practicalAdvice: stringList(value.practicalAdvice),
    precautions: stringList(value.precautions),
    disclaimer: 'This plan is AI-generated. Costs, travel times and availability are estimates; verify important details before booking.',
  };
}

async function generateTravelPlan(preferences) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new AppError(503, 'AI planning is not configured on this server.');

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const timeout = Number(process.env.GEMINI_TIMEOUT_MS) || 30000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: buildPrompt(preferences) }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.45 } }),
      signal: controller.signal,
    });

    if (response.status === 429) throw new AppError(429, 'The AI service quota is temporarily exhausted. Please try again later.');
    if (response.status === 503) throw new AppError(503, 'The AI model is temporarily busy. Please try again in a moment.');
    if (!response.ok) throw new AppError(502, 'The AI service could not generate a plan right now.');
    const payload = await response.json();
    const rawText = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('') || '';
    return normalizePlan(extractJson(rawText), preferences.days);
  } catch (error) {
    if (error.name === 'AbortError') throw new AppError(504, 'The AI service took too long to respond.');
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { generateTravelPlan, normalizePlan };
