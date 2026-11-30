# Database

## Collections

| Model | Important fields | Indexes/relationships |
|---|---|---|
| User | name, normalized unique email, hidden bcrypt password, admin flag, preferences, settings | Unique email; referenced by Trip/Favourite |
| Place | name, slug, state, images, categories, budget tier, attractions, transport, status | Unique slug; only Published records reach public V2 routes |
| Trip | user, title, preferences snapshot, normalized plan | user + updatedAt; user references User |
| Favourite | user, place | Unique user + place compound index |
| State | name, slug, description, image, status | Unique name and slug |
| Blog | title, slug, place, Markdown content, status | Unique slug; optional Place reference |
| AIChatHistory | user, city, messages | Legacy unique user + city history |

## Example fictional Trip

```json
{
  "user": "64f000000000000000000001",
  "title": "Jaipur · 3 days",
  "preferences": { "startingLocation": "Delhi", "destination": "Jaipur", "days": 3, "travellers": 2, "budget": 25000 },
  "plan": { "summary": "A heritage-focused plan", "itinerary": [{ "day": 1, "title": "Arrival" }] }
}
```

`Trip.preferences` and `Trip.plan` are snapshots because an AI plan has a flexible but server-normalized shape. Before saving, the same validators used for generation run again. CRUD is owner-scoped in `tripController.js`.

## Data flow

Mongoose validates writes, MongoDB stores documents, controllers convert them into JSON, frontend services return that JSON and React renders it. Password hashes are selected only during login and never returned.
