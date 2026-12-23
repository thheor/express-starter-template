# Starter Template for Express Application

A starter template for building Express 5 REST APIs with TypeScript. It includes Drizzle ORM on Neon PostgreSQL, Better Auth, Zod request validation, structured logging, and (in development) a Scalar API reference UI.

## Features

- Express 5 with TypeScript ESM and path aliases
- Request logging (`tslog`), CORS, Helmet (production), 404 and centralized error handling
- Neon PostgreSQL via Drizzle ORM (`neon-http`) with Drizzle Kit migrations
- Better Auth with email/password sign-in, Drizzle adapter, and OpenAPI plugin
- Scalar API documentation rendered from `src/openapi.json` (development only)
- Request validation middleware built on Zod
- `ApiError` utility for consistent HTTP error responses

## Tech Stack

- **Runtime:** Node.js, TypeScript 7, `tsx`
- **Framework:** Express 5
- **Database:** Neon PostgreSQL (`@neondatabase/serverless`), Drizzle ORM, Drizzle Kit
- **Auth:** Better Auth, `@better-auth/drizzle-adapter`
- **Validation:** Zod 4
- **Docs:** `@scalar/express-api-reference`
- **Middleware:** `helmet`, `cors`, `dotenv`, `tslog`
- **Package manager:** pnpm 12.15.0

## Prerequisites

- Node.js (the project targets Node 26 types; any Node version supported by `tsx` and TypeScript 7 should work)
- pnpm 12.15.0 (`packageManager` is pinned; `devEngines` requires pnpm)
- A Neon PostgreSQL database and connection string

## Installation

```bash
git clone <repository-url>
cd express-starter-template
pnpm install
```

Create a `.env` file in the project root. `dotenv` loads `.env` (the tracked `.env.example` is not loaded automatically). All variables below are required and validated at startup:

```dotenv
NODE_ENV=development
PORT=3000
BASE_URL=http://localhost:3000
API_KEY=your-api-key
DATABASE_URL=postgresql://user:password@host/database
CORS_ORIGIN=http://localhost:3000
BETTER_AUTH_PATH=api/v1/auth
BETTER_AUTH_SECRET=0123456789abcdef0123456789abcdef
```

| Variable             | Rules                                          |
| -------------------- | ---------------------------------------------- |
| `NODE_ENV`           | `development`, `test`, or `production`         |
| `PORT`               | Number >= 1000, defaults to `3000`             |
| `BASE_URL`           | Non-empty string (Better Auth base URL)        |
| `API_KEY`            | Non-empty string                               |
| `DATABASE_URL`       | Non-empty PostgreSQL connection string         |
| `CORS_ORIGIN`        | Non-empty string; allowed origin in production |
| `BETTER_AUTH_PATH`   | Non-empty string; Better Auth base path        |
| `BETTER_AUTH_SECRET` | Exactly 32 characters                          |

Drizzle Kit (`drizzle.config.ts`) and the database client also read `DATABASE_URL` from `.env`.

Generate and apply the database schema (tables: `user`, `session`, `account`, `verification`):

```bash
# Generate a migration from the Drizzle schema
pnpm db:generate <migration_name>

# Apply migrations
pnpm db:migrate

# Or push the schema directly to the database
pnpm db:push
```

## Usage

Start the development server with auto-reload:

```bash
pnpm dev
```

The server runs at `http://localhost:3000` by default.

- `GET /` returns `"Hello Express Starter Template"`.
- Better Auth endpoints are mounted at `/api/v1/auth/*` by `src/app.ts`; keep `BETTER_AUTH_PATH` set to `api/v1/auth` so Better Auth's base path matches.
- OpenAPI docs are served at `http://localhost:3000/api/v1/docs` when `NODE_ENV=development`.

Build for production and run the compiled output:

```bash
pnpm build   # emits JavaScript into dist/ using tsconfig.build.json
pnpm start   # runs node ./dist/server.js
```

In production, Helmet is enabled, CORS only allows `CORS_ORIGIN`, and the API docs route is not registered.

## Project Structure

```text
src/
├── app.ts                  # Express app, middleware, route mounting, docs
├── server.ts               # HTTP server entry point and process handlers
├── config/
│   ├── config.ts           # Zod environment validation
│   └── consts.ts           # Shared constants (API_V1)
├── database/
│   ├── db.ts               # Neon + Drizzle client
│   ├── schema.ts           # Drizzle schema entry (re-exports auth schema)
│   └── auth-schema.ts      # Better Auth tables and relations
├── middlewares/
│   ├── errorHandler.ts     # ApiError and 500 error responses
│   ├── notFound.ts         # 404 JSON handler
│   ├── requestLogger.ts    # Request duration / status logging
│   ├── requireAuth.ts      # Placeholder
│   └── validate.ts         # Zod validation middleware
├── routes/
│   ├── index.ts            # API v1 router
│   └── users/
│       ├── login.routes.ts # Login route stub
│       └── user.routes.ts  # Empty
├── utils/
│   ├── auth.ts             # Better Auth configuration
│   ├── error.ts            # ApiError class
│   └── logger.ts           # tslog logger
└── openapi.json            # OpenAPI 3.1 spec used by Scalar docs
```

## Scripts

| Command                   | Description                                            |
| ------------------------- | ------------------------------------------------------ |
| `pnpm dev`                | Start dev server with `tsx watch src/server.ts`        |
| `pnpm build`              | Compile with `tsc -p ./tsconfig.build.json` to `dist/` |
| `pnpm start`              | Run compiled server (`node ./dist/server.js`)          |
| `pnpm typecheck`          | Type-check with `tsc --noEmit`                         |
| `pnpm db:generate <name>` | Generate Drizzle migration with a name                 |
| `pnpm db:migrate`         | Apply Drizzle migrations                               |
| `pnpm db:push`            | Push schema directly with Drizzle Kit                  |
| `pnpm test`               | Placeholder script; exits with an error                |

## Testing

No test suite is configured yet. `pnpm test` is a placeholder that exits with an error. Run `pnpm typecheck` to verify types.
