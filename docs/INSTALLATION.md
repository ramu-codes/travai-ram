# Installation

## Requirements

- Node.js 20.19 or newer (global `fetch` and the current Mongoose driver are used)
- npm
- MongoDB local or Atlas connection
- Optional Gemini API key for planning

## Steps

```bash
git clone https://github.com/ramu-codes/travai-ram.git
cd travai-ram/backend
npm install
copy .env.example .env.local

cd ../frontend
npm install
copy .env.example .env.local
```

Configure backend `.env.local`, start `npm run dev` in `backend`, then in another terminal run it in `frontend`. Open `http://localhost:5173`.

The public UI can render its bundled catalogue if MongoDB content is unavailable, but authentication, saved data and real AI planning need the API. AI planning returns a clear 503 if no Gemini key is configured.
