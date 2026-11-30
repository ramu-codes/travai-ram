# AI Integration

Gemini converts structured preferences into an itinerary shape; it does not provide verified booking data.

## Flow

1. `AIPlanner.jsx` collects bounded fields, not a free-form prompt.
2. `tripService.generate` sends JSON to `POST /api/ai/plans`.
3. `aiLimiter` restricts public use.
4. `plannerValidators.js` trims strings, caps arrays and enforces numeric ranges.
5. `geminiService.js` builds the server-owned instruction and calls the configured model with a timeout.
6. Code strips optional fences, parses JSON and reconstructs allowlisted fields.
7. Itinerary length must equal the requested day count.
8. Results receive an explicit estimate disclaimer before rendering.

## Configuration and errors

`GEMINI_API_KEY` stays in `backend/.env.local` (or the deployment environment); `GEMINI_MODEL` and timeout are configurable. Missing configuration returns 503, quota exhaustion 429, a temporarily busy model 503, upstream problems/malformed JSON 502 and timeout 504. The frontend displays these messages and never substitutes a fake generated plan.

## Cost and safety considerations

The 12/hour limit reduces casual abuse but does not implement per-account quotas or billing. Prompt temperature is restrained. Strings/item counts are bounded again after generation. TravAI renders text through React escaping and never injects AI HTML.
