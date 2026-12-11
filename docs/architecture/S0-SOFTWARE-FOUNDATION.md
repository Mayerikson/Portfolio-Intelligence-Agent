# PIA S0 — Software Foundation

**Status:** merged into `main` through PR #12 on 2026-12-10; PR CI passed. Not a production release.  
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
4. Install dependencies: `npm ci` (the committed lockfile is the source of truth; CI migration to `npm ci` is tracked in issue #18).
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

The PR CI passed on run [48667830062](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/actions/runs/48667830062): dependency installation, audit, lint, typecheck, all three API health tests, API build and web build succeeded. `package-lock.json` is committed at the repository root. CI still uses `npm install` and uploads a temporary lockfile artifact; issue #18 tracks switching to `npm ci` and removing the obsolete artifact step.

## Security boundary

- Local PostgreSQL credentials in .env.example are development-only.
- The database port is bound to loopback, not all network interfaces.
- The API disables request logging; configured authorization, cookie and API-key headers are redacted.
- Readiness failures return a generic 503 without exposing database errors.
- No API route mutates an external system.
- No GitHub credentials, model keys or private project data are required.
- This scaffold is not an authentication boundary and must not be exposed to the public internet.

## Next gate

S0 code is merged and CI is green. Its local runtime smoke test and Compose/CI reproducibility hardening remain tracked in [issue #18](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/18). S1 begins with the threat-model and identity decision gate in [issue #19](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/19), followed by principal/session, deny-by-default authorization, audit trail and isolation tests. No private connector or sensitive project data may be connected before those controls are implemented and verified.
