# Testing

## Automated commands

| Command | What it verifies |
|---|---|
| `frontend: npm run build` | JSX, imports, CSS/Tailwind processing and production bundles |
| `frontend: npm run lint` | JavaScript quality and React hooks rules |
| `backend: npm run check` | Syntax of all handwritten backend JavaScript |
| `backend: npm test` | Gemini response normalization without network access |

All four passed during the V2 modernization.

## Manual test matrix

- Guest: home → filter Explore → destination → planner → result.
- Theme: System/Light/Dark persistence and OS preference reaction.
- Auth: registration validation, duplicate email, invalid login, reload restoration and logout.
- Redirect: favourite/save as guest → login → prior page.
- Ownership: user A cannot read/delete user B's trip IDs.
- AI: missing key, quota 429, timeout, malformed response and valid response.
- Responsive: 320px, 600px, 960px and desktop; keyboard through menu/forms/drawer.

## Current verification limitation

No supported browser controller or installed headless browser was available in the implementation environment. The production build was inspected, but screenshot-level rendering and live external-service flows were not claimed.
