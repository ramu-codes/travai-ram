# Troubleshooting

## API does not start

- `MONGODB_URI is required`: copy `backend/.env.example` and set the value.
- Mongo selection timeout: start local MongoDB or allow the host IP in Atlas.
- JWT error during register/login: use a random secret of at least 32 characters.

## Planner error

- 503: set `GEMINI_API_KEY` on the backend, not the frontend.
- 429: wait for the TravAI or provider quota window.
- 502: provider failed or returned malformed/incomplete JSON; retry and inspect server logs.
- 504: increase `GEMINI_TIMEOUT_MS` cautiously or check outbound connectivity.

## Frontend shows bundled catalogue

The destination API was unavailable or unseeded. Confirm `VITE_API_URL`, API health, CORS `CLIENT_URL` and published Place documents.

## Login succeeds but protected requests fail

Check browser storage for `travai-token`, server `JWT_SECRET` stability, token expiry and API URL. Changing the secret invalidates existing sessions; log out and back in.

## Build/lint problems

Delete only generated `node_modules`/`dist`, run `npm install`, then the documented command. Application code is JavaScript; do not restore tsconfig or TypeScript dependencies.
