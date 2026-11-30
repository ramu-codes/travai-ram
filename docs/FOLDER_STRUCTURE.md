# Folder Structure

```text
travai-ram/
├── ai-services/              Legacy prompt reference (not runtime)
├── backend/
│   ├── config/               MongoDB connection
│   ├── controllers/          HTTP request handlers
│   ├── middleware/           Auth, errors and rate limits
│   ├── models/               Mongoose schemas
│   ├── routes/               REST endpoint definitions
│   ├── scripts/              Source verification
│   ├── services/             Gemini business integration
│   ├── tests/                Node test-runner tests
│   ├── utils/                Shared errors/async/user response helpers
│   ├── validators/           Request normalization and limits
│   └── server.js             API entry point
├── frontend/
│   ├── public/               Browser-served static assets
│   └── src/
│       ├── components/       Reusable auth, destination, layout, planner and UI pieces
│       ├── context/          Session and theme state
│       ├── data/             Transparent bundled public catalogue
│       ├── hooks/            Pointer-reflection behavior
│       ├── pages/            Route-level screens
│       ├── services/         HTTP API clients
│       ├── styles/           Global design system
│       ├── App.jsx           Route table
│       └── main.jsx          Browser entry point
├── docs/                     Maintainer and learner documentation
├── DESIGN.md                 Visual system contract
├── PROJECT_AUDIT.md          Baseline findings and verification
└── README.md                 Setup and project index
```

Generated `node_modules/` and `frontend/dist/` are intentionally excluded from the source guide.
