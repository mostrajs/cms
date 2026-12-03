---
"@mostrajs/cms": patch
---

The Admin's document list takes a `limit` of 100 at most, and the plugin no longer has a health route.

**Behaviour changes - read before upgrading**
- `GET /admin/cms/collections/:collection/documents` answers `400` to a `limit` over 100, as the version and media lists do. Read more documents page by page with `offset`.
- `GET /admin/cms/health` is removed and answers `404`. Medusa's own `GET /health` checks the server. A CMS config that does not resolve shows on every CMS route as a `500` with its problem, and `validateConfig(config)` from `@mostrajs/cms` finds it in a test of your project.
