# Frontend

## Startup

`index.html` resolves the theme before paint and loads `src/main.jsx`. The entry point mounts `BrowserRouter`, `ThemeProvider`, `AuthProvider`, `ErrorBoundary` and `App`.

## Routing

`App.jsx` lazy-loads every page. Public routes include `/`, `/explore`, `/destinations/:slug`, `/planner`, `/planner/results` and `/about`. `ProtectedRoute.jsx` guards `/trips` and `/profile`, preserving the intended path in router state.

## State

- Page-local `useState`: forms, filters, loading, errors and notices.
- `AuthContext`: user, session restoration and account actions.
- `ThemeContext`: System/Light/Dark preference.
- `sessionStorage`: the current generated plan so a refresh/login redirect does not immediately discard it.

## API communication

`api.js` constructs the base URL, applies JSON headers/JWT and converts non-2xx responses into `ApiError`. Domain services keep endpoint names out of components. Explore uses a 300ms debounce plus `AbortController`; planner also passes a cancellation-capable signal path.

## Rendering states

`StatusState.jsx` contains skeleton, empty and error views. Auth/planner forms use `role="alert"` or status messages. If the public API is unavailable, Explore clearly labels and uses the bundled catalogue; private data never receives a fake fallback.

## Component hierarchy

```mermaid
flowchart TD
  main[main.jsx] --> Providers[Theme + Auth]
  Providers --> App[App routes]
  App --> Layout[AppLayout]
  Layout --> Navbar
  Layout --> Page[Lazy route page]
  Layout --> Footer
  Page --> UI[GlassPanel / Button / StatusState]
  Page --> Domain[DestinationCard / ItineraryTimeline]
```
