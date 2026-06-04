# Codebase Audit

## Summary
- Total smells found: 12
- Critical: 3 | High: 5 | Medium: 4

## Issues

| File | Issue | Severity | Explanation |
|------|-------|----------|-------------|
| src/routes.js | MD5 used for password hashing | CRITICAL | MD5 is not a password hashing algorithm. Rainbow tables can crack it instantly. |
| src/routes.js | req.body spread directly into DB | CRITICAL | Enables NoSQL injection attacks. No input sanitization. |
| src/routes.js | .env not in .gitignore | CRITICAL | Exposes database URL and JWT secret if repo is public. |
| src/routes.js | JWT auth block duplicated in every route | HIGH | Copy-pasted 5 times. Any change requires updating all 5 places. |
| src/routes.js | N+1 query in shipment listing | HIGH | Fetches user from DB inside a loop. 100 shipments = 101 DB queries. |
| src/routes.js | No .catch() on User.findById inside loop | HIGH | Silent failure if any user lookup fails. Response never sends. |
| src/routes.js | No permission check on DELETE route | HIGH | Any authenticated user can delete any shipment. |
| src/routes.js | Missing .catch() on profile route | HIGH | Unhandled promise rejection crashes the server silently. |
| src/routes.js | var used throughout | MEDIUM | Function-scoped hoisting causes hard to debug bugs. Use const/let. |
| src/routes.js | Dead code — commented out routes | MEDIUM | Old /all-users and /test-hash routes still in codebase as comments. |
| src/routes.js | Magic strings for status and role | MEDIUM | 'delivered', 'admin', 'pending' hardcoded with no constants. |
| src/app.js | Unused imports (path, fs, http, os) | MEDIUM | path, fs, http, os imported but never used. |