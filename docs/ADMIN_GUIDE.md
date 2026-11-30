# Admin guide

TravAI has a protected administrator console at `/admin`. The navigation link is visible only when the authenticated user has `isAdmin: true`; the backend independently checks the same role for every `/api/admin/*` request.

## Create a local demo administrator

In PowerShell, run the seed command with credentials supplied only to the current process:

```powershell
cd backend
$env:DEMO_ADMIN_NAME='TravAI Demo Admin'
$env:DEMO_ADMIN_EMAIL='admin@example.test'
$env:DEMO_ADMIN_PASSWORD='choose-a-strong-demo-password'
npm run seed:admin
```

Do not use demo credentials in production. Rotate any shared password and keep environment files out of Git.

## Console sections

- **Overview:** real user, destination, publication and saved-trip counts.
- **Destinations:** search records, create or edit essential content, publish/draft and delete.
- **Users:** inspect accounts, promote/demote roles and delete accounts with confirmation.
- **System:** API and database-content status.

The current administrator cannot modify or delete their own account from the console. The backend also prevents deletion or demotion of the final administrator.

## Demo destinations

Run `npm run seed:destinations` from `backend`. The script inserts eight published records only when their slugs do not already exist, so rerunning it will not overwrite administrator edits. Source links and verification dates are stored on every seeded record.
