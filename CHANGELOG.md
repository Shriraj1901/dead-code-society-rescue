# CHANGELOG

## [Refactored] — 2026-06-04

### Security Fixes

- CRITICAL: Replaced MD5 with bcrypt (12 rounds) for password hashing
  Reason: MD5 is a general-purpose hash, not a password hashing algorithm.
  Rainbow tables can crack MD5-hashed passwords instantly.
  Improvement: Passwords are now computationally infeasible to crack even
  if the database is compromised.

- CRITICAL: Added Joi validation on all request bodies
  Reason: Raw req.body was being spread directly into Mongoose, enabling
  NoSQL injection attacks.
  Improvement: All inputs are validated and sanitised before any DB operation.

- CRITICAL: Added .env to .gitignore
  Reason: DATABASE_URL and JWT_SECRET were exposed to anyone with repo access.
  Improvement: Secrets are now excluded from version control.

### Architecture Refactors

- Restructured flat 328-line routes.js into MVC (routes, controllers, services, models)
  Reason: Single file was handling routing, business logic, and DB queries simultaneously.
  Improvement: Each layer has one responsibility. Changes are isolated.

- Extracted JWT auth check into dedicated auth.middleware.js
  Reason: Auth block was copy-pasted 5 times across routes.
  Improvement: One place to update auth logic for the entire app.

- Added centralized error handling middleware
  Reason: Error handling was inconsistent and duplicated across routes.
  Improvement: All errors flow through one handler with consistent response format.

### Performance Fixes

- Fixed N+1 query in shipment listing — replaced loop with .populate()
  Reason: Fetching 100 shipments triggered 101 DB queries.
  Improvement: Now always 2 queries regardless of result count.

### Code Quality

- Replaced all var with const/let throughout codebase
- Rewrote all .then() chains as async/await
- Added centralized custom error classes (NotFoundError, UnauthorizedError, etc.)
- Added JSDoc on all exported service and controller functions
- Added permission check on DELETE shipment route
- Removed dead code (commented-out routes, unused imports)
- Replaced magic strings with validated Joi enums