# Security

## Implemented controls

- bcrypt cost 12 and 8–72 character password input.
- Normalized unique emails and generic login failure.
- HS256 JWT algorithm allowlist, issuer and seven-day expiry.
- Current user reloaded for every protected request.
- Owner ID included in Trip/Favourite queries.
- Server-only Gemini/database/JWT secrets.
- Auth/AI/general rate limits, 100KB body limits and external AI timeout.
- CORS allowlist, disabled `x-powered-by`, clickjacking/MIME/referrer/permission headers.
- Regex escaping, bounded pagination and field length limits.
- AI output parsed/normalized and rendered through React escaping.
- No Redis, fake payment, public profile-by-ID or unauthenticated onboarding update.

## Production checklist

- Use HTTPS and a strong generated JWT secret.
- Restrict MongoDB network access and user permissions.
- Restrict/rotate the Gemini key and set provider budgets.
- Add a deployment-specific Content Security Policy.
- Store logs without tokens, passwords or request secrets.
- Back up MongoDB and test restoration.
- Use a shared limiter store only when deploying multiple API instances.
- Add CSRF protection if authentication moves from bearer headers to cookies.

JWT local storage is a pragmatic current choice but makes XSS prevention important. TravAI does not render raw HTML; future Markdown rendering must sanitize content.
