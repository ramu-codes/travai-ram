# TravAI V2

**Plan smarter. Explore more. Travel better.**

TravAI is a guest-first MERN travel planning platform for discovering Indian destinations and generating structured, personalized itineraries with Google Gemini. Visitors can explore and plan without creating an account; authentication is required only for personal saved trips, favourites and profile settings.

## Implemented features

- Responsive destination discovery with search, state, category, budget and sort controls.
- Destination detail pages with attractions, transport, timing and clearly labelled estimates.
- Three-step AI planner and validated day-by-day result view.
- Public AI planning with instance-local request limits.
- Registration/login with bcrypt password hashing and JWT sessions.
- Owner-scoped saved trips and favourites in MongoDB.
- Light, Dark and System themes with persisted preference.
- Protected responsive admin console for destination CRUD, publishing, metrics and user roles.
- Idempotent, source-attributed demo catalogue with eight Indian destinations.
- Route-based frontend code splitting, request cancellation and bundled public fallback content.
- Centralized backend validation/errors and modular controllers/services/models.

TravAI does not provide booking, live inventory, real-time transport or guaranteed costs. AI results must be verified before travel.

## Architecture

```mermaid
flowchart LR
    B[React browser client] -->|JSON / Bearer JWT| E[Express API]
    E --> C[Controllers and validation]
    C --> M[(MongoDB)]
    C --> G[Gemini REST API]
    E --> R[Instance-local rate limits]
```

Redis is not used or required. The memory-backed limiter is appropriate for the intended single-instance deployment; multiple API instances need a compatible shared limiting strategy.

## Technology

| Layer | Technology |
|---|---|
| Frontend | React 19, JavaScript/JSX, Vite, Tailwind CSS v4, React Router, Lucide React |
| Backend | Node.js, Express 5, JavaScript, express-rate-limit |
| Data | MongoDB, Mongoose |
| Security | bcrypt, JWT, input validation, CORS allowlist, security headers |
| AI | Gemini REST API called only by the backend |

## Quick start

Prerequisites: Node.js 20.19+, npm and MongoDB.

```bash
git clone https://github.com/ramu-codes/travai-ram.git
cd travai-ram

cd backend
npm install
copy .env.example .env.local

cd ../frontend
npm install
copy .env.example .env.local
```

Edit `backend/.env.local` with a local `MONGODB_URI`, a random `JWT_SECRET` of at least 32 characters and, for AI planning, `GEMINI_API_KEY`.

Seed the demo catalogue before the first run:

```bash
cd backend
npm run seed:destinations
```

To create a local demo administrator, set `DEMO_ADMIN_EMAIL` and `DEMO_ADMIN_PASSWORD` in your terminal for one command, then run `npm run seed:admin`. These values are intentionally not stored in source control.

Start the API and client in separate terminals:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`. The API defaults to `http://localhost:3001/api`.

## Environment variables

| Variable | Location | Required | Purpose |
|---|---|---:|---|
| `MONGODB_URI` | Backend | Yes | MongoDB connection string |
| `JWT_SECRET` | Backend | Yes | Signs seven-day HS256 sessions |
| `GEMINI_API_KEY` | Backend | For AI | Server-only Gemini credential |
| `GEMINI_MODEL` | Backend | No | Defaults to `gemini-2.5-flash` |
| `CLIENT_URL` | Backend | No | Comma-separated CORS allowlist |
| `VITE_API_URL` | Frontend | No | Public API base URL |

Never place a Gemini key, database string or JWT secret in a `VITE_` variable.

## Verification

```bash
cd frontend
npm run build
npm run lint

cd ../backend
npm run check
npm test
```

The latest verification completed the frontend build, backend syntax/unit checks, live local MongoDB login/admin API flow, and one structured Gemini itinerary request successfully.

## Documentation

- [Project audit](PROJECT_AUDIT.md)
- [Design system](DESIGN.md)
- [Project overview](docs/PROJECT_OVERVIEW.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Folder structure](docs/FOLDER_STRUCTURE.md)
- [File guide](docs/FILE_GUIDE.md)
- [Frontend](docs/FRONTEND.md)
- [Backend](docs/BACKEND.md)
- [Database](docs/DATABASE.md)
- [API reference](docs/API_REFERENCE.md)
- [Authentication](docs/AUTHENTICATION.md)
- [AI integration](docs/AI_INTEGRATION.md)
- [Data flow](docs/DATA_FLOW.md)
- [Component guide](docs/COMPONENT_GUIDE.md)
- [Styling and theme](docs/STYLING_AND_THEME.md)
- [Security](docs/SECURITY.md)
- [Environment variables](docs/ENVIRONMENT_VARIABLES.md)
- [Installation](docs/INSTALLATION.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Testing](docs/TESTING.md)
- [Admin guide](docs/ADMIN_GUIDE.md)
- [Changelog](docs/CHANGELOG.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Learning guide](docs/LEARNING_GUIDE.md)
- [Interview preparation](docs/INTERVIEW_PREPARATION.md)

## Deployment notes

Build the frontend with `npm run build` and serve `frontend/dist` from a static host. Run `backend/server.js` on a Node host with HTTPS, environment secrets and network access to MongoDB/Gemini. Configure `VITE_API_URL` before the frontend build and `CLIENT_URL` on the API.

## Known limitations

- Demo destination information and estimates still require editorial review before production use.
- Remote destination photos require network access and should be replaced with controlled, licensed assets.
- No password reset, email verification, social login or booking system is displayed or claimed.
- Browser screenshot QA was unavailable in the implementation environment; responsive CSS, production build, API and unit verification passed.

## Security reporting

Do not commit `.env` files or credentials. See [Security](docs/SECURITY.md) for the implemented controls and production checklist.

## Author

Ramu Chaurasiya — [GitHub](https://github.com/ramu-codes)
