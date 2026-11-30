# Deployment

## Frontend

Set `VITE_API_URL` to the HTTPS API origin, run `npm ci && npm run build`, and host `frontend/dist` as a single-page application with fallback rewrites to `index.html`.

## Backend

Run `npm ci --omit=dev && npm start` on a Node 20.19+ host. Provide production `MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY` and exact `CLIENT_URL`. The host must allow outbound HTTPS to MongoDB/Gemini and terminate TLS.

## Release order

1. Create least-privileged MongoDB/API credentials.
2. Deploy and check `GET /api/health`.
3. Build frontend against that API URL.
4. Test registration, login, public planning and an owner-scoped trip.
5. Verify CORS blocks an unlisted origin and monitoring does not record secrets.

One API instance matches the current in-memory limiter. For horizontal scaling, select an approved shared limiter store and document the operational dependency; Redis is intentionally not part of this repository.
