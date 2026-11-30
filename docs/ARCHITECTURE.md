# Architecture

TravAI is a modular monolith: one browser application, one Express API and one MongoDB database. This keeps deployment and learning simple while preserving boundaries between presentation, transport, controllers, services and persistence.

```mermaid
flowchart TD
  UI[React pages/components] --> S[Frontend service modules]
  S -->|HTTPS JSON| MW[Express security/rate/auth middleware]
  MW --> RT[Route modules]
  RT --> C[Controllers + validators]
  C --> DB[(Mongoose / MongoDB)]
  C --> GS[Gemini service]
  GS --> G[Google Gemini REST API]
```

## Frontend

`main.jsx` installs routing and global contexts. `App.jsx` lazy-loads pages. Pages own screen state; components own reusable rendering; services own HTTP details. `AuthContext` is the only session-state owner and `ThemeContext` is the only theme-state owner.

## Backend

`server.js` applies headers, CORS, body limits and global rate limits before routes. Routes compose authentication/rate middleware with controllers. Controllers validate input and call Mongoose or Gemini. Expected failures use `AppError`; `errorMiddleware.js` creates one response shape.

## Persistence

User, Place, State, Blog, Trip, Favourite and AIChatHistory are MongoDB models. V2 personal resources query with both resource ID and `req.user._id`, so knowing another ID does not grant access.

## Authentication

```mermaid
sequenceDiagram
  participant B as Browser
  participant A as Express API
  participant M as MongoDB
  B->>A: POST /auth/login
  A->>M: Find normalized email (+password hash)
  A->>A: bcrypt.compare + sign JWT
  A-->>B: Safe user + JWT
  B->>A: Authorization: Bearer JWT
  A->>A: Verify HS256 token
  A->>M: Reload user without password
  A-->>B: Owner-scoped resource
```

## Gemini boundary

The browser never receives the API key and cannot send an arbitrary prompt. `plannerValidators.js` bounds fields; `geminiService.js` builds the prompt, uses a timeout, parses JSON and rebuilds an allowlisted response structure.
