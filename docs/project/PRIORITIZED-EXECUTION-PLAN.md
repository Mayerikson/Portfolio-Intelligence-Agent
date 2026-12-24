# PIA — Prioritized Execution Plan

> **Direção anterior, preservada como histórico.** O papel vigente do PIA está no [mandato](../audits/enterprise-360/MANDATE.md); em caso de conflito, vale o mandato.

**Snapshot:** 2026-12-10  
**Baseline:** S0 merged in PR #12.  
**Source of execution truth:** linked GitHub issues; this document defines sequence, dependencies and acceptance gates.

## Priority principles

1. Security and reproducibility before features.
2. Authorization before retrieval; retrieval before model reasoning.
3. Read-only before any write capability.
4. Human approval for consequential decisions and actions.
5. Evidence and provenance before dashboards, scores or recommendations.
6. Do not build a vector database, worker fleet or multi-agent runtime without measured need.

## P0 — Close S0 and approve S1 design

### P0.1 — S0 environment hardening
**Issue:** [#18](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/18)

- [ ] Validate/fix Compose interpolation and `docker compose config`.
- [ ] Use `npm ci` in CI with the committed lockfile.
- [ ] Remove obsolete temporary lockfile artifact upload.
- [ ] Start PostgreSQL and verify API readiness.
- [ ] Verify Windows CMD setup and document the result.

**Exit criteria:** fresh checkout + `npm ci` + Compose + API health check + `npm run check` succeed without manual file edits or real credentials.

### P0.2 — S1 security and identity decision gate
**Issue:** [#19](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/19)

- [ ] Threat model for the actual S0 runtime and intended S1 boundary.
- [ ] Define principal and grants at portfolio/project scope.
- [ ] Decide authentication strategy and provider boundary.
- [ ] Define session storage, expiry, logout, revocation and cookie/CSRF/CORS policy.
- [ ] Define environment boundary, secret handling and data classification.
- [ ] Record the decision in an ADR and obtain owner approval.

**Exit criteria:** approved ADR, documented threat model, explicit residual risks and test matrix. This issue is a decision gate, not permission to connect private data.

## P1 — Implement S1 identity, authorization and audit

### P1.1 — Principal and session lifecycle
**Issue:** [#20](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/20)

- [ ] Provider-neutral authentication boundary.
- [ ] Authenticated principal contract.
- [ ] Session creation, validation, expiry, logout and revocation.
- [ ] Secure cookie and CSRF protections according to the approved ADR.
- [ ] Negative tests for missing, invalid, expired and revoked sessions.

### P1.2 — Policy layer and isolation
**Issue:** [#21](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/21)

- [ ] Central policy service with deny-by-default.
- [ ] Explicit grants for portfolio/project scope.
- [ ] Enforce policy in API/service/data access layers, not only in UI.
- [ ] Deny cross-project access and ambiguous scope.
- [ ] Verify revocation takes effect for future reads.
- [ ] Test allowed, denied and revoked access paths.

### P1.3 — Audit and security regression
**Issue:** [#22](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/22)

- [ ] Audit events for auth, access decisions, grants and revocations.
- [ ] Actor, action, target, scope, outcome, timestamp and correlation ID.
- [ ] Redact credentials, cookies, tokens and sensitive payloads.
- [ ] Tests for IDOR, cross-project reads, session expiry, revocation and policy failure.
- [ ] Retention and access policy for audit records.

**S1 exit gate:** authentication works; policy is default-deny; cross-project isolation and revocation tests pass; audit events are verifiable and contain no secrets. No private connector is enabled by S1 alone.

## P2 — S2 Portfolio Catalog

**Issue:** [#23](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/issues/23)

- [ ] Versioned migrations for Portfolio and Project.
- [ ] Internal CRUD with Zod validation and transactions.
- [ ] Owner, purpose, status and access classification.
- [ ] Every operation protected by S1 policy.
- [ ] Audit trail for create/update.
- [ ] UI states for loading, empty, error and success.

**Exit criteria:** internal catalog works end-to-end, all reads/writes are scoped by policy, changes are auditable, and no external system is mutated.

## P3 — S3 GitHub read-only connector

After S1 and S2 gates:

- Select pilot repositories explicitly with the owner.
- Prefer a GitHub App installed only on the allowlist.
- Request only endpoint-justified read permissions.
- Implement pagination, rate-limit handling, checkpointing, idempotency, deduplication and revocation.
- Use synthetic/public fixtures first.
- Do not request Contents/Issues/Pull Requests write, Administration, Secrets or Workflows write.

## P4 — S4/S5 evidence and executive surface

- Evidence store with source URI, external ID, version, locator, capture time, classification and provenance.
- Deduplication and freshness tracking.
- Timeline by project.
- Dashboard and reports where each factual claim maps to evidence or is marked `NOT_VERIFIED`.
- No status, hours, revenue or completion inferred from commit volume alone.

## P5 — S6/S7 read-only chat and operations

- Provider-neutral model adapter only after quality, cost and privacy evaluation.
- Chat receives only authorization-filtered evidence.
- Citations, abstention, bounded budgets and prompt-injection evals.
- PEC starts as manual commitments/check-ins; human-reported effort stays separate from GitHub telemetry.
- No mutation tools exposed to the model.

## P6 — Later capabilities

Opportunity & Learning, Knowledge Reuse and Portfolio Engineering Intelligence remain later slices with their own validation, rights, security and owner-approval gates. They do not block the first Portfolio Intelligence vertical slice and must not be pulled into S1 prematurely.

## Explicitly out of scope until separately approved

- Private GitHub connection before S1/S2 security gates.
- Production/public deployment.
- AI provider or embeddings before evals and privacy/cost decision.
- External writes, automatic backlog changes, auto-merge, deployment or autonomous code execution.
- Sharing raw code, documents, customer data, personal data or credentials across projects.
