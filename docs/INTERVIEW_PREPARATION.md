# Interview Preparation

## Project introductions

**30 seconds:** TravAI is a guest-first MERN application for discovering Indian destinations and generating structured trip plans with Gemini. React provides a responsive themeable client, Express validates and rate-limits requests, MongoDB stores accounts and owner-scoped trips, and AI output is normalized before display.

**One minute:** Add that V2 migrated the TypeScript prototype to documented JavaScript, removed false Redis requirements, made exploration/planning public, restricted authentication to personal data and introduced modular controllers, services, validators, centralized errors and route splitting. It avoids booking claims and labels AI/cost estimates.

**Three minutes:** Demonstrate Home → Explore filters → Detail → three-step Planner → Result. Then sign in, save the result and show My Trips. Explain the request path through `api.js`, Express rate/auth middleware, validators, Gemini or Mongoose, then safe JSON back to React. Close with known limitations: small reviewed catalogue, live credentials required and instance-local limiting.

## 55 project-specific questions and answers

1. **What problem does TravAI solve?** It combines Indian destination discovery and preference-based itinerary drafting in one guest-accessible flow.
2. **Why MERN?** One language across UI/API, component-based React, simple Express middleware and flexible travel-plan documents in MongoDB.
3. **Why a modular monolith?** It is easier to deploy and learn than microservices while still separating routes, controllers, services and models.
4. **Why JavaScript instead of TypeScript?** The project requirement mandated a complete migration while preserving runtime validation.
5. **Where does the frontend start?** `index.html` loads `main.jsx`, which mounts providers and `App`.
6. **Why lazy-load pages?** Route-level splitting reduces initial JavaScript and loads page code only when visited.
7. **How are routes defined?** `App.jsx` declares public/auth/protected routes with React Router.
8. **What does ProtectedRoute protect?** Client navigation to My Trips/Profile; server authorization remains the real security boundary.
9. **How is global auth state managed?** AuthContext owns the safe user, restores the token session and exposes account actions.
10. **How is theme state managed?** ThemeContext persists System/Light/Dark and updates root data attributes.
11. **How is theme flash reduced?** An inline script resolves the stored/system preference before React and CSS render.
12. **Why not store every form in Context?** Planner/filter state is local and does not need global subscriptions or abstraction.
13. **How does Explore debounce?** A 300ms effect timer delays the request and cleanup cancels timer/AbortController.
14. **Why cancel requests?** Older searches should not overwrite newer results and consume unnecessary work.
15. **What is the bundled catalogue?** A transparent public fallback when the API is unavailable, never simulated private data.
16. **How does the API wrapper work?** It builds the base URL, JSON/JWT headers, parses JSON and throws typed non-2xx errors.
17. **How are UI errors shown?** Forms use alerts; list pages use reusable error/empty/loading states.
18. **How does Express start?** It connects MongoDB first, then opens the HTTP listener.
19. **Why connect before listening?** It prevents accepting requests the data layer cannot fulfill.
20. **What is middleware order?** Headers → CORS → parsers → static uploads → general limiter → routes → 404/error.
21. **Why central error middleware?** It creates consistent safe JSON and avoids repeated controller try/catch blocks.
22. **What does asyncHandler do?** It forwards rejected controller promises to Express error handling.
23. **What is AppError?** An expected HTTP status/message carrier distinguished from unknown internal failures.
24. **How is registration validated?** Name/email/password are normalized and bounded before uniqueness/hash/database work.
25. **How are passwords stored?** bcrypt hashes with cost 12; User.password is `select:false`.
26. **Why cap password at 72?** bcrypt effectively processes up to 72 bytes; the UI/API document a predictable bound.
27. **How are tokens structured?** HS256 JWT with subject user ID, issuer and seven-day expiry.
28. **How is token verification restricted?** `jwt.verify` explicitly allows HS256 and uses the server secret.
29. **Why reload the user for each protected request?** Deleted accounts and changed roles take effect immediately.
30. **How is authorization different from authentication?** Authentication identifies the user; owner-scoped queries decide which resource they may access.
31. **How are trips owner-scoped?** Queries include both trip ID and `req.user._id`.
32. **How are duplicate favourites prevented?** A unique compound index on user and place plus an upsert.
33. **Why use Mixed for plan snapshots?** AI plans are structured but evolving; service validation defines the runtime contract.
34. **How is a plan validated before saving?** Preferences and the generated plan pass the same validators/normalizer again.
35. **What indexes matter?** Unique User.email, Trip user+updatedAt and Favourite user+place.
36. **How is destination search safe?** Search length is bounded and regex metacharacters are escaped.
37. **How is pagination bounded?** Page is at least one and limit is clamped to 1–24.
38. **How is Gemini called?** Backend `fetch` sends a server-built prompt to the configured REST model.
39. **Why not call Gemini from React?** That would expose the key and allow uncontrolled prompts/usage.
40. **How is prompt injection reduced?** The client submits bounded structured fields, not arbitrary instructions.
41. **How are AI responses validated?** JSON is extracted, parsed and rebuilt from allowlisted bounded fields; itinerary length must match.
42. **What happens without a Gemini key?** The API returns 503; it never fabricates a plan.
43. **How are Gemini timeouts handled?** AbortController cancels at the configured deadline and returns 504.
44. **How are quota failures handled?** Upstream 429 becomes a clear 429 message to retry later.
45. **What are the rate limits?** General 300/15m, auth 20/15m and AI 12/hour per client key.
46. **What is the rate-limit limitation?** Counters are process-local and do not coordinate across multiple instances.
47. **Why is Redis absent?** No runtime code used it; the requirement explicitly removed its false documentation/deployment burden.
48. **What baseline security headers exist?** MIME sniffing prevention, frame denial, referrer policy and disabled camera/microphone/geolocation.
49. **How does CORS work?** Only the comma-separated exact CLIENT_URL origins receive browser access.
50. **How are XSS risks reduced?** React escapes strings and TravAI does not render AI/user content as HTML.
51. **How is accessibility addressed?** Semantic landmarks, labels, focus rings, status roles, alt text, 44px controls and reduced motion.
52. **Why use CSS variables?** One semantic token set updates all components consistently across themes.
53. **How is pointer reflection optimized?** Direct CSS variable writes are throttled by requestAnimationFrame without React state.
54. **What automated verification exists?** Vite build, ESLint, backend recursive syntax check and Node normalization test.
55. **What would you improve next?** Integration/browser tests, reviewed seed content, CSP, recovery/email flows and production observability.

## Architecture explanation

The browser is untrusted presentation. Frontend services speak JSON to Express. Express applies cross-cutting middleware before route-specific auth/rates. Controllers coordinate validators and either Mongoose or the Gemini service. MongoDB persists user-owned data; Gemini remains a replaceable external boundary. Errors move back through one middleware and the frontend translates them into accessible UI states.

## Common follow-ups

- **Why localStorage JWT?** It is simple for a portfolio API, but it raises XSS importance. Secure HTTP-only cookies with CSRF protection are a valid future alternative.
- **Why no Axios?** Native fetch and AbortController cover the current needs with one less dependency.
- **Why keep legacy routes?** To avoid breaking existing admin/content workflows while V2 consumer code moves to the new contracts.
- **How would you scale?** Multiple stateless API instances, shared limiter, managed MongoDB, CDN static frontend and monitored Gemini budgets.

## Demonstration sequence

1. Toggle System/Light/Dark.
2. Submit Home quick planner values and show prefilled steps.
3. Filter destinations, open a detail and explain fallback disclosure if present.
4. Generate a plan with configured Gemini; point out estimate disclaimer.
5. Attempt Save signed out and show preserved login return.
6. Save/open/delete in My Trips.
7. Briefly show source layers and run build/test commands.
