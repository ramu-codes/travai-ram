# Component Guide

| Component | Props/state | Parent/users | Theme/styling |
|---|---|---|---|
| `AppLayout` | none | App routes | Global background and `.site-main` |
| `Navbar` | local mobile-open | AppLayout | Token-driven capsule; active NavLink |
| `Footer` | none | AppLayout | Transparent surface/top border |
| `Button` | `to`, `variant`, `loading`, native props | All pages | Primary/secondary/hero pill variants |
| `GlassPanel` | `as`, `className`, children | Cards/forms/panels | `.glass` and pointer reflection |
| `StatusState` exports | count/title/message/retry | Explore/MyTrips | Token-aware skeleton/feedback |
| `DestinationCard` | `destination`, optional `onFavourite` | Home/Explore | Image, metadata, glass hover |
| `ItineraryTimeline` | `days` | TripResults | Accent line and day markers |
| `AuthLayout` | title/subtitle/children | Login/Register | Split image/glass shell |
| `ProtectedRoute` | children | App | Session-ready redirect logic |

Example:

```jsx
<DestinationCard
  destination={place}
  onFavourite={(selected) => saveFavourite(selected._id)}
/>
```

Components do not fetch unless their responsibility is global state (`AuthContext`). Pages coordinate services so reusable presentation components stay predictable.
