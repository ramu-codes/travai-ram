# Data Flow

## Opening the site

`index.html` resolves theme → `main.jsx` mounts providers → AuthContext optionally restores `/auth/profile` → App lazy-loads the route → AppLayout renders navigation/content/footer.

## Exploring/searching

Explore filter change → 300ms debounce → prior request abort → `destinationService` → `GET /places` → destination controller builds published-only query → MongoDB → cards. API failure → labelled bundled public catalogue.

## AI plan

```mermaid
flowchart LR
  Form[AIPlanner form] --> Service[tripService]
  Service --> Limit[AI rate limiter]
  Limit --> Validate[planner validator]
  Validate --> Gemini[Gemini service]
  Gemini --> Normalize[Response normalization]
  Normalize --> Result[TripResults]
```

## Registration/login

Auth form → AuthContext → authService → API validation → User model/bcrypt/JWT → safe user and token → preserved route redirect.

## Saving and deleting a trip

TripResults save → guest redirects to Login or authenticated POST `/trips` → preferences/plan revalidated → Trip stores `user=req.user._id`. MyTrips delete → DELETE `/trips/:id` → query includes ID and owner → 204 → local list removes card.

## Protected route

ProtectedRoute waits for `ready`. Signed-out users go to Login with `state.from`; successful auth returns there. API authorization remains mandatory even if client navigation is bypassed.

## Theme and logout

Theme button cycles System → Light → Dark, ThemeContext persists and updates root attributes. Logout removes token/user and navigates home; private API access then returns 401.
