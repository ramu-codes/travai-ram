# Environment Variables

Copy each `.env.example` to `.env.local`. The backend loads `.env.local` before `.env`, and Vite also supports the local file automatically. Never commit real values.

## Backend

| Name | Default/example | Notes |
|---|---|---|
| `PORT` | `3001` | Express listening port |
| `NODE_ENV` | `development` | Hosting/runtime mode |
| `CLIENT_URL` | `http://localhost:5173` | Comma-separated exact CORS origins |
| `MONGODB_URI` | local `travai` database | Required before server listens |
| `JWT_SECRET` | long random value | Required; minimum 32 characters enforced when signing |
| `GEMINI_API_KEY` | none | Required only for AI planning |
| `GEMINI_MODEL` | `gemini-2.5-flash` | Provider model identifier |
| `GEMINI_TIMEOUT_MS` | `30000` | Abort timeout |
| `CLOUDINARY_*` | none | Used only by retained legacy admin upload routes |

## Frontend

`VITE_API_URL` defaults to `http://localhost:3001/api`. `VITE_` values are public at build time; never use them for secrets.

No Redis variable exists.
