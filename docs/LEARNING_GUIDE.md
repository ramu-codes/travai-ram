# Learning Guide

Read the project in this order.

1. **Entry points:** `frontend/index.html`, `src/main.jsx`, `src/App.jsx`, `backend/server.js`. Trace how browser and API start. Practice adding a public `/contact` route and health field.
2. **React fundamentals:** `Home.jsx` and `DestinationCard.jsx`. Learn JSX, props, mapping and events. Practice extracting the interest chip.
3. **React Router:** `App.jsx`, `Navbar.jsx`, `ProtectedRoute.jsx`. Follow route params/state/redirects. Practice a protected settings child route.
4. **Components and props:** `Button`, `GlassPanel`, `StatusState`. Observe composition instead of duplicated markup.
5. **State/hooks:** `Explore.jsx`. Study `useState`, `useEffect`, `useMemo`, debounce and cleanup. Practice a new supported category filter.
6. **Context:** ThemeContext then AuthContext. Compare visual global state with asynchronous session state.
7. **API communication:** `api.js` then each domain service. Follow headers, errors and `AbortController`.
8. **Express routing:** `routes/placeRoutes.js` and `controllers/destinationController.js`. See route/controller separation.
9. **Controllers/services:** Compare simple planner controller with complex Gemini service.
10. **MongoDB/Mongoose:** User, Place, Trip and Favourite. Study validation, selection and indexes.
11. **JWT/auth:** Auth validators/controller/middleware plus frontend AuthContext. Draw registration and protected-request sequences.
12. **Middleware:** Read `server.js` in execution order, then rate/error/auth middleware.
13. **Gemini:** Trace form → service → route → validation → prompt → normalization → results.
14. **Security:** Read `SECURITY.md`; try to identify why client-only route protection is insufficient.
15. **Deployment/testing:** Read scripts, `TESTING.md` and `DEPLOYMENT.md`; practice with a disposable database/key.

For interviews, explain one request end to end before memorizing individual libraries. The save-trip flow demonstrates React state, HTTP, JWT, middleware, validation, MongoDB ownership and UI feedback in one example.
