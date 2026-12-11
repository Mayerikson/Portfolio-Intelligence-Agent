# PIA — Project Handoff

**Snapshot:** 2026-12-10  
**Repository:** [Mayerikson/Portfolio-Intelligence-Agent](https://github.com/Mayerikson/Portfolio-Intelligence-Agent)  
**Default branch:** `main`  
**Current baseline:** `1aa4930804ee4f277a44395624014b4a242c8098`  
**Latest merged delivery:** PR [#12 — S0 Software Foundation](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/pull/12)

## 1. Executive status

S0 is merged. The PR CI run [#48667830062](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/actions/runs/48667830062) completed successfully:

- dependency installation and `npm audit`;
- ESLint;
- TypeScript checks for contracts, API and web;
- 3 API health tests;
- API and web production builds.

The root `package-lock.json` is committed. This is a software foundation, **not an operational PIA MVP and not a production release**.

## 2. Approved product direction — preserve

- Scope: `portfolio`.
- Evolution: full, delivered in staged slices.
- Interface: both — executive dashboard + read-only chat + operations center.
- Agent identity: `independent`.
- Autonomy: `assisted`.
- Product shape: one PIA with two coordinated functional cores, not autonomous independent agents:
  1. Portfolio Intelligence Core.
  2. Opportunity & Learning Intelligence.
- Idea intake: `hybrid`.
- Evaluation/review: `hybrid`, with human decision in the agreed cadence.
- Cross-portfolio learning: `sanitized`, with provenance, rights review and contextual approval by the destination owner.
- PEC is initially manual, then read-only/assisted; do not infer effort from commits.
- Human approval remains mandatory for decisions and actions with impact.

**Important distinction:** `independent` is the approved identity of the PIA agent. The user authentication provider and login/session strategy are still undecided.

## 3. What S0 actually delivered

- npm workspaces: `packages/contracts`, `apps/api`, `apps/web`.
- Shared Zod health contract.
- Fastify API with `/health/live` and `/health/ready`; readiness probes PostgreSQL with `SELECT 1`.
- PostgreSQL connection pool and Drizzle adapter.
- React/Vite interface shell with an API status indicator and honest empty states.
- Docker Compose PostgreSQL service.
- Strict TypeScript, ESLint, Vitest and GitHub Actions CI.
- Dependabot update configuration.
- Root `package-lock.json`.

## 4. What is not implemented

Do not describe or treat these capabilities as available yet:

- user authentication, sessions, identity provider or project authorization;
- portfolio/project catalog CRUD or domain migrations;
- project-level data isolation enforcement;
- GitHub App/private repository integration or any external connector;
- evidence store, ingestion, provenance pipeline or retrieval;
- AI provider, orchestration, functional chat, embeddings or citations;
- persistent PEC/operations workflows;
- Opportunity & Learning runtime;
- production deployment, backups/restore or incident operations;
- any external write action.

The current UI is a foundation shell. Most navigation sections are intentionally unavailable. The API has health endpoints only.

## 5. Known S0 stabilization work

Issue [#18](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/18) tracks the remaining reproducibility/smoke-test work:

1. Validate and normalize variable interpolation in `compose.yaml`; run `docker compose config`.
2. Change CI from `npm install` to `npm ci` using the committed lockfile.
3. Remove the temporary lockfile artifact-upload step from CI.
4. Run PostgreSQL locally and verify `GET /health/ready`.
5. Confirm the documented local workflow on Node 22.

The current Compose file contains backslashes immediately before variable expressions; do not assume Compose works until the configuration check passes. CI currently uses `npm install`, not `npm ci`.

## 6. Priority execution queue

| Priority | Work | GitHub |
|---|---|---|
| P0 | S0 Compose/CI/local smoke-test hardening | [#18](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/18) |
| P0 | S1 threat model and authentication decision gate | [#19](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/19) |
| P1 | Principal, authentication adapter and session lifecycle | [#20](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/20) |
| P1 | Deny-by-default policy layer and project isolation | [#21](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/21) |
| P1 | Audit trail and security regression suite | [#22](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/22) |
| P2 | Internal portfolio/project catalog | [#23](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/23) |

Execution order and acceptance criteria are in [PRIORITIZED-EXECUTION-PLAN.md](PRIORITIZED-EXECUTION-PLAN.md).

## 7. Required gates

- Close S0 stabilization #18 before treating local setup as reproducible.
- Approve threat model and authentication/session ADR in #19 before implementing auth.
- Complete principal/session #20 and policy/isolation #21 before private source integration.
- Complete audit/security tests #22 before advancing to private GitHub data.
- Only then build catalog S2 #23 and consider GitHub read-only integration.
- Never grant write permissions to the MVP GitHub connector.
- Never expose the current scaffold publicly or connect private data before S1 security gates pass.

## 8. Open maintenance items

At this snapshot, Dependabot PRs #13–#17 are open. Review each independently; do not batch-merge dependency updates without CI and peer-range verification. PRs #13–#16 passed their observed CI runs. PR #17 proposes TypeScript 7.0.2 and its CI failed during dependency installation: `typescript-eslint@8.75.0` declares peer support `typescript >=4.8.4 <6.1.0`, so 7.0.2 is incompatible with the current lint toolchain. Keep the merged TypeScript 6.0.3 baseline unless the toolchain is deliberately upgraded and the full checks pass. Failure run: [#48668183490](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/actions/runs/48668183490).

Issue #7 remains the weekly portfolio-review item created by the existing workflow; it is not proof of automatic portfolio analysis or email delivery.

## 9. Local developer workflow (Windows CMD)

From the repository root:

```cmd
copy .env.example .env
docker compose config
docker compose up -d db
npm ci
```

Then open two CMD windows in the repository root:

```cmd
npm run dev:api
```

```cmd
npm run dev:web
```

Open `http://localhost:5173`. API readiness endpoint: `http://127.0.0.1:3001/health/ready`.

Run quality checks:

```cmd
npm run check
npm audit --audit-level=high
```

If `docker compose config` fails, stop and resolve issue #18 before proceeding. Do not expose the development server to the public internet.

## 10. Resume instruction

When returning to PIA, first inspect the latest `main`, open issues and Dependabot PRs. Continue with issue #18 and issue #19; do not re-create S0 or reopen merged PR #12. Preserve the approved product direction and security boundaries above.
