# File Guide

This guide covers every V2 runtime source file. Legacy compatibility files are grouped separately.

## Frontend entry and state

### [`frontend/src/main.jsx`](../frontend/src/main.jsx)

Mounts React and installs routing, the error boundary and global contexts. Change provider order carefully because `App` expects both contexts.

### [`frontend/src/App.jsx`](../frontend/src/App.jsx)

Defines lazy public/protected routes. Depends on `AppLayout` and `ProtectedRoute`; all navigation depends on this route table.

### [`frontend/src/context/AuthContext.jsx`](../frontend/src/context/AuthContext.jsx)

Restores JWT sessions, owns the current safe user and wraps auth/profile services. Components use `useAuth`; edit here when session persistence rules change.

### [`frontend/src/context/ThemeContext.jsx`](../frontend/src/context/ThemeContext.jsx)

Resolves System/Light/Dark, listens to OS preference and updates root attributes. Navbar and CSS consume its output.

## Frontend services and data

### [`frontend/src/services/api.js`](../frontend/src/services/api.js)

Shared fetch wrapper, JWT header and `ApiError`. All domain services depend on it; keep response parsing centralized.

### [`frontend/src/services/authService.js`](../frontend/src/services/authService.js)

Maps account actions to `/auth` endpoints. Used only by `AuthContext`.

### [`frontend/src/services/destinationService.js`](../frontend/src/services/destinationService.js)

Builds destination query strings and detail requests. Used by Explore and DestinationDetails.

### [`frontend/src/services/tripService.js`](../frontend/src/services/tripService.js)

Maps AI, saved trip and favourite operations. Used by Planner, Results, MyTrips and destination save controls.

### [`frontend/src/data/destinations.js`](../frontend/src/data/destinations.js)

Small bundled public catalogue and derived state/category lists. It is an honest offline/unseeded fallback, not private mock state. Replace or expand only with reviewed content.

## Frontend reusable components

### Layout

- [`AppLayout.jsx`](../frontend/src/components/layout/AppLayout.jsx): sculpture, navbar, route outlet, footer and scroll restoration.
- [`Navbar.jsx`](../frontend/src/components/layout/Navbar.jsx): active links, accessible mobile disclosure, theme cycle and account actions.
- [`Footer.jsx`](../frontend/src/components/layout/Footer.jsx): brand, navigation, repository and AI-estimate notice.

### UI and routing

- [`Button.jsx`](../frontend/src/components/ui/Button.jsx): consistent button/Link variants and loading state.
- [`GlassPanel.jsx`](../frontend/src/components/ui/GlassPanel.jsx): glass wrapper plus reflection hook.
- [`StatusState.jsx`](../frontend/src/components/ui/StatusState.jsx): loading skeleton, empty and error states.
- [`ErrorBoundary.jsx`](../frontend/src/components/ui/ErrorBoundary.jsx): catches render failures outside event handlers.
- [`ProtectedRoute.jsx`](../frontend/src/components/routes/ProtectedRoute.jsx): waits for session restore then redirects signed-out users.
- [`useGlassReflection.js`](../frontend/src/hooks/useGlassReflection.js): writes pointer coordinates directly to CSS variables using one animation frame.

### Domain components

- [`DestinationCard.jsx`](../frontend/src/components/destinations/DestinationCard.jsx): destination image/metadata/detail link/favourite callback.
- [`ItineraryTimeline.jsx`](../frontend/src/components/planner/ItineraryTimeline.jsx): renders normalized day entries; receives no untrusted HTML.
- [`AuthLayout.jsx`](../frontend/src/components/auth/AuthLayout.jsx): split image/form shell shared by login and registration.

## Frontend pages

- [`Home.jsx`](../frontend/src/pages/Home.jsx): hero, quick planner handoff, interest/state discovery and four bundled cards.
- [`Explore.jsx`](../frontend/src/pages/Explore.jsx): debounced/cancelled API search, supported filters, sorting, drawer and fallback disclosure.
- [`DestinationDetails.jsx`](../frontend/src/pages/DestinationDetails.jsx): public detail data, estimate disclaimer, plan and favourite actions.
- [`AIPlanner.jsx`](../frontend/src/pages/AIPlanner.jsx): three-step form, input retention, API call and session result persistence.
- [`TripResults.jsx`](../frontend/src/pages/TripResults.jsx): validated result, copy/edit/save actions and advice panels.
- [`Login.jsx`](../frontend/src/pages/Login.jsx): current-password form, session acceptance and preserved redirect.
- [`Register.jsx`](../frontend/src/pages/Register.jsx): name/email/password confirmation and account creation.
- [`MyTrips.jsx`](../frontend/src/pages/MyTrips.jsx): private list/open/delete operations with no fake fallback.
- [`Profile.jsx`](../frontend/src/pages/Profile.jsx): private profile/preference update form.
- [`About.jsx`](../frontend/src/pages/About.jsx): product boundaries and security overview.
- [`NotFound.jsx`](../frontend/src/pages/NotFound.jsx): unknown-route recovery.

## Frontend configuration/style

- [`frontend/index.html`](../frontend/index.html): metadata, favicon, pre-paint theme script and JavaScript entry.
- [`frontend/vite.config.js`](../frontend/vite.config.js): React/Tailwind plugins and production sourcemaps.
- [`frontend/eslint.config.js`](../frontend/eslint.config.js): JavaScript/JSX and hooks linting.
- [`frontend/src/styles/global.css`](../frontend/src/styles/global.css): all tokens, material, component layout and breakpoints.

## Backend entry and infrastructure

- [`backend/server.js`](../backend/server.js): Express composition, middleware order, route mounting, database-first startup and shutdown.
- [`backend/config/database.js`](../backend/config/database.js): reads `MONGODB_URI`, connects with a startup timeout and closes gracefully.
- [`backend/middleware/authMiddleware.js`](../backend/middleware/authMiddleware.js): verifies HS256 bearer JWT, reloads user and checks admin flag.
- [`backend/middleware/rateLimiters.js`](../backend/middleware/rateLimiters.js): general/auth/AI instance-local policies.
- [`backend/middleware/errorMiddleware.js`](../backend/middleware/errorMiddleware.js): 404 and safe global errors.
- [`backend/utils/AppError.js`](../backend/utils/AppError.js): operational status/message carrier.
- [`backend/utils/asyncHandler.js`](../backend/utils/asyncHandler.js): rejected-promise forwarding.
- [`backend/utils/userResponse.js`](../backend/utils/userResponse.js): password-free public user projection.

## Backend validation, service and controllers

- [`backend/validators/authValidators.js`](../backend/validators/authValidators.js): email/name/password/profile normalization and limits.
- [`backend/validators/plannerValidators.js`](../backend/validators/plannerValidators.js): numeric ranges, string bounds and allowlisted planner fields.
- [`backend/services/geminiService.js`](../backend/services/geminiService.js): prompt, timeout, Gemini REST request, JSON extraction and normalized plan.
- [`backend/controllers/authController.js`](../backend/controllers/authController.js): registration, bcrypt login, JWT creation and profile changes.
- [`backend/controllers/destinationController.js`](../backend/controllers/destinationController.js): escaped search, bounded pagination and published details.
- [`backend/controllers/plannerController.js`](../backend/controllers/plannerController.js): validates then generates a public plan.
- [`backend/controllers/tripController.js`](../backend/controllers/tripController.js): owner-scoped trips/favourites and revalidation before saving.

## Backend routes and models

- [`backend/routes/authRoutes.js`](../backend/routes/authRoutes.js): auth/profile endpoint composition.
- [`backend/routes/placeRoutes.js`](../backend/routes/placeRoutes.js): public destination reads.
- [`backend/routes/aiRoutes.js`](../backend/routes/aiRoutes.js): rate-limited planner and compatibility alias.
- [`backend/routes/tripRoutes.js`](../backend/routes/tripRoutes.js): authenticated trip/favourite routes.
- [`backend/models/User.js`](../backend/models/User.js): account hash/profile/settings schema.
- [`backend/models/Place.js`](../backend/models/Place.js): destination content schema.
- [`backend/models/Trip.js`](../backend/models/Trip.js): saved preference/plan snapshots.
- [`backend/models/Favourite.js`](../backend/models/Favourite.js): unique user/place relation.

## Verification files

- [`backend/scripts/checkSource.js`](../backend/scripts/checkSource.js): recursively executes Node syntax checks while excluding generated/upload data.
- [`backend/tests/geminiService.test.js`](../backend/tests/geminiService.test.js): verifies normalization without external calls.

## Legacy compatibility modules

`State.js`, `Blog.js`, `AIChatHistory.js`, `stateRoutes.js`, `blogRoutes.js`, `adminRoutes.js`, `uploadRoutes.js`, `seed_advanced.js` and `ai-services/prompts/templates.md` support earlier content/admin workflows. V2 consumer pages do not depend on them. Keep `requireAdmin` on all write/admin routes; test before expanding their use.
