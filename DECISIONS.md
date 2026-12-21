# Architecture decisions

## 1. Whitelist writable resume fields
`updateResume` and `uploadResume` used to spread request or LLM data into
Mongo. A client could overwrite `userId`, and a prompt-injected upload could
set `public: true`. All writes now go through `pickResumeFields`, and
server-owned fields (`userId`, `public`) are set last.
Trade-off: new schema fields must be added to the whitelist on purpose.

## 2. Validate input types at the auth boundary
Credentials must be strings. This closes NoSQL operator injection
(`{"email": {"$ne": null}}`) without adding a sanitizer dependency.
Emails are lowercased; passwords are capped at 72 chars (bcrypt limit).

## 3. Async bcrypt, cost 12
Sync bcrypt blocked the event loop for every login. Existing hashes keep
working because the cost factor is stored in the hash.

## 4. Rate limits per surface
AI routes: 10/min. Login and register: 20 per 15 min. Behind a proxy set
`TRUST_PROXY=1`, otherwise every user shares one IP bucket.

## 5. Fail fast, fail quietly
Missing env vars stop startup with a clear message. 5xx responses return a
generic message; details go to server logs only.

## 6. One place for session expiry
The axios response interceptor logs out on a 401 for any non-auth request,
so pages no longer need their own expired-token handling.
Known follow-up: the JWT lives in localStorage. Moving to an httpOnly cookie
would reduce XSS exposure but needs CSRF protection and CORS changes.

## 7. Formatting
Prettier config lives in `client/.prettierrc`. Files that earlier patch runs
had minified onto single lines were reformatted once in a style-only commit.
