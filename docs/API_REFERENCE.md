# API Reference

Base path: `/api`. JSON errors use `{ "message": "...", "details": optional }`.

| Method | Endpoint | Auth | Purpose | Common responses |
|---|---|---:|---|---|
| GET | `/health` | No | Service health metadata | 200 |
| POST | `/auth/register` | No | Create account; body: name, email, password, optional mobile | 201, 400, 409, 429 |
| POST | `/auth/login` | No | Return safe user and JWT | 200, 400, 401, 429 |
| GET | `/auth/profile` | Yes | Restore current user | 200, 401 |
| PUT | `/auth/profile` | Yes | Update name/mobile/preferences | 200, 400, 401 |
| PUT | `/auth/settings` | Yes | Update notification settings | 200, 401 |
| GET | `/places` | No | Published destinations; query: search, state, category, budget, sort, page, limit | 200 |
| GET | `/places/:idOrSlug` | No | One published destination | 200, 404 |
| POST | `/ai/plans` | No | Generate validated plan from preferences | 200, 400, 429, 502, 503, 504 |
| POST | `/ai/generate-itinerary` | No | Backward-compatible alias for plan generation | Same as above |
| GET | `/trips` | Yes | List current user's trips | 200, 401 |
| POST | `/trips` | Yes | Save validated preferences + plan | 201, 400, 401 |
| DELETE | `/trips/:id` | Yes | Delete current user's trip | 204, 401, 404 |
| GET | `/trips/favourites/list` | Yes | List populated favourite places | 200, 401 |
| POST | `/trips/favourites/:placeId` | Yes | Add published destination | 201, 401, 404 |
| DELETE | `/trips/favourites/:placeId` | Yes | Remove favourite | 204, 401 |

Example planner body:

```json
{
  "startingLocation": "Pune",
  "destination": "Munnar",
  "days": 5,
  "travellers": 2,
  "budget": 45000,
  "interests": ["Nature"],
  "environment": "Mountains",
  "travelStyle": "Balanced",
  "transport": "Flexible"
}
```

Legacy `/states`, `/blogs`, `/admin` and `/upload` routes remain mounted for compatibility. Admin/upload mutations require `requireAdmin`; consumer V2 pages do not call them.
