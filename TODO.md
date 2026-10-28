# TODO

## 🐛 P0 — Broken right now

- [x] Fix `.env`: remove single quotes around `DATABASE_URL` (dotenv doesn't strip `'`, runtime DB calls fail)
- [x] Fix package.json scripts: `build`/`start` are dead → `"start": "tsx src/server.ts"`, `"typecheck": "tsc"`
- [ ] Add db script: `"db:generate": "drizzle-kit generate --name"` (run as `pnpm db:generate init`)
- [ ] Wire validator in: move `utils/validator.ts` → `middlewares/validate.ts`, add `req[source] = result.data` fix, use it in users routes

## 🛡️ P1 — Error handling

- [ ] `errorHandler` respects `err.statusCode`/`status` (400/413 passthrough, never leak internal 500 messages)
- [ ] Process crash hooks: `unhandledRejection`/`uncaughtException` → `logger.fatal` + `process.exit(1)`

## 🔐 P2 — Security / auth

- [ ] CORS allowlist from env: add `CORS_ORIGINS` to zod schema, prod → `BASE_URL` only, `credentials: true` when cookie auth lands
- [ ] Add `helmet()` as first middleware
- [ ] `requireApiKey` middleware (Auth global middleware): `X-API-Key` vs `env.API_KEY` with `timingSafeEqual`, scoped to routers so `/` and `/docs` stay public
- [ ] DB error mapping in mutation routes: `23505`/`23503` → 409 instead of raw 500

## 🧹 P3 — Consistency cleanup

- [ ] Resolve `consts.ts` drift: mount routes at `/api/v1` + `/api/docs`, or delete `consts.ts`
- [ ] Delete empty `src/routes/index.ts` (or make it the v1 router)
- [ ] Logger timezone: keep +7h `clock` for `pretty` only, prod `json` logs stay UTC
- [ ] Stop dumping full result sets: `logger.info(result)` → log `rows.length` or drop

## ⏳ Auth roadmap (original items)

- [ ] Tambah better auth — per-user sessions/JWT, after `requireApiKey` (add rate-limit on login first)
- [x] Tambah drizzle
- [x] Neon database
- [x] Not found global middleware
- [ ] Auth global middleware → covered by `requireApiKey` above
- [x] Zod validate global middleware → code exists (`utils/validator.ts`), still needs wiring (see P0)
- [x] Error handler global middleware → exists, needs status fix (see P1)

## 🚫 Deliberately later

Tests · rate limiting (when auth lands) · OpenAPI-from-zod · tsup build (when Dockerizing) · dev proxy (when frontend starts)
