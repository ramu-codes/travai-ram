# Backend

## Startup and middleware order

`server.js` loads environment variables, creates Express, disables the framework header, adds security headers, checks CORS, limits JSON/urlencoded bodies, exposes uploads, applies the general API limiter and then mounts routes. `notFound` and `errorHandler` run last. MongoDB must connect before the listening socket opens.

## Request lifecycle

```text
HTTP request
→ security headers / CORS / body parsing / general rate limit
→ route-specific AI/auth limit
→ optional requireAuth / requireAdmin
→ async controller
→ validator
→ Mongoose model or Gemini service
→ JSON response
→ global error handler on failure
```

## Module responsibilities

- Routes declare HTTP shape and middleware.
- Controllers coordinate input, services and models.
- Validators return safe normalized values or throw `AppError`.
- Services own external API behavior.
- Models own database constraints/indexes.
- Utilities prevent repeated response/error code.

## Error handling

`asyncHandler` forwards rejected promises. Operational errors retain their safe message/status. Mongoose validation becomes 400, duplicate keys become 409, and unknown internal errors become a generic 500 without a production stack trace.

## Rate limiting

General API traffic is capped at 300 requests per 15 minutes, auth at 20 per 15 minutes and planning at 12 per hour per client key. These counters live in the Node process and reset on restart.
