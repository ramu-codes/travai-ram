# Authentication

## Lifecycle

1. Registration validates and normalizes fields.
2. The API checks normalized email uniqueness.
3. bcrypt hashes the password with cost 12.
4. MongoDB stores only the hash.
5. The API signs a seven-day HS256 JWT with `sub` equal to the user ID.
6. The browser stores token and safe user separately in local storage.
7. On reload, `AuthContext` calls `/auth/profile`; failure clears local session state.
8. Protected requests attach `Authorization: Bearer <token>`.
9. `requireAuth` verifies the signature/algorithm and reloads the account.
10. Logout removes browser session state; the stateless token expires naturally.

```mermaid
sequenceDiagram
  User->>React: Submit login
  React->>API: Email + password
  API->>MongoDB: Find email with hidden hash selected
  API->>API: bcrypt.compare
  API-->>React: Safe user + signed JWT
  React->>API: GET /trips + Bearer JWT
  API->>API: verify token
  API->>MongoDB: find trips where user = req.user._id
  API-->>React: Only account-owned trips
```

Generic incorrect-credential responses reduce account discovery. There is no password reset, social sign-in or email verification UI because those workflows are not implemented.
