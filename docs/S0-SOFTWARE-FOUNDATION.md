# PIA S0 — Software Foundation

**Status:** implementation prepared in PR #12; CI passed; not yet merged or released.  
**Baseline:** PIA v0.2.0 technical foundation, approved by the owner on 2026-12-10.  
**Autonomy:** assisted. **Identity:** independent.

## Scope delivered by S0

- npm workspaces for shared contracts, API and web interface;
- strict TypeScript baseline and ESLint flat configuration;
- Fastify API with liveness and dependency-readiness endpoints;
- PostgreSQL connection pool and Drizzle adapter;
- Zod health response contract;
- React + Vite interface shell with an actual API readiness check;
- Docker Compose PostgreSQL service for local development;
- GitHub Actions quality workflow and Dependabot update policies;
- automated API health endpoint tests.

## Explicitly not delivered

S0 is infrastructure, not the operational PIA MVP. It does not yet include authentication, user sessions, project-level authorization, portfolio/project CRUD, business tables or migrations, GitHub App or private repository access, AI provider, retrieval, embeddings, evidence ingestion, PEC persistence, production deployment or external write actions.

The web interface intentionally shows empty states and API/database connection status. It does not fabricate project metrics or claim that unimplemented capabilities are available.

## Local setup

1. Install Node.js 22.24.0 or a compatible Node 22 release.
2. Copy .env.example to .env and keep the credentials local.
3. Start PostgreSQL: `docker compose up -d db`.
4. Install dependencies: `npm install`.
5. In terminal 1, start the API: `npm run dev:api`.
6. In terminal 2, start the web app: `npm run dev:web`.
7. Open http://localhost:5173. The API health endpoint is proxied by Vite; direct endpoint: http://127.0.0.1:3001/health/ready.

## Verification

- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run check`
- `npm audit --audit-level=high`

The CI workflow passed on run 48666682884: dependency audit reported zero vulnerabilities, all three API health tests passed, and the API/web production builds completed. It generated package-lock.json as artifact 16465940468. The lockfile must still be committed to the repository before release builds are treated as reproducible; do not use this scaffold for production deployment until that gate is closed.

## Security boundary

- Local PostgreSQL credentials in .env.example are development-only.
- The database port is bound to loopback, not all network interfaces.
- The API disables request logging; configured authorization, cookie and API-key headers are redacted.
- Readiness failures return a generic 503 without exposing database errors.
- No API route mutates an external system.
- No GitHub credentials, model keys or private project data are required.
- This scaffold is not an authentication boundary and must not be exposed to the public internet.

## Next gate

S0 is complete only after CI passes, the generated package lock is reviewed and committed, and the owner accepts the PR. S1 then introduces authentication, session handling, authorization policy and isolation tests before any private connector or sensitive project data is connected.
