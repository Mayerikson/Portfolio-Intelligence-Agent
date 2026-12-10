# ADR-009 — Technical Foundation and MVP Boundary

**Status:** Accepted for S0 technical baseline — owner approval on 2026-12-10. Remaining open decisions are not approved by this status.  
**Date:** 2026-12-10.  
**Supersedes:** none.  
**Related:** ADR-002 (Assisted Autonomy), ADR-007 (Cross-Portfolio Knowledge Reuse), ADR-008 (Method Knowledge Lifecycle), Portfolio Engineering Intelligence.

## Context

The PIA has a consolidated conceptual architecture and governance baseline, but the current repository does not contain an application runtime. The owner selected a full staged evolution and a combined interface: executive dashboard, conversational interface, and operations center.

The technical baseline must support both functional cores without turning the PIA into an autonomous multi-agent system or weakening project boundaries.

## Proposed decision

Adopt a **modular monolith** as the initial deployment architecture, with explicit domain, application, policy, connector, and interface boundaries.

Approved technology baseline for S0 and subsequent MVP slices:

- TypeScript on Node.js 22+;
- npm workspaces (selected for the initial scaffold);
- Fastify REST API;
- React + Vite web application;
- PostgreSQL with Drizzle and explicit migrations;
- PostgreSQL-backed worker/job table for the first background tasks;
- Zod contracts;
- Vitest, integration tests, and Playwright;
- Docker Compose for reproducible local development;
- GitHub Actions for CI.

Initial package versions are pinned in workspace manifests; the CI-generated lockfile must be reviewed and committed before release builds. Production hosting, identity provider, and model provider remain open until evaluated.

## MVP boundary

The first vertical slice is Portfolio Intelligence Core in read-only mode:

1. owner-managed portfolio and project catalog;
2. explicit repository allowlist;
3. GitHub App integration with minimum read permissions, after separate approval;
4. normalized artifacts and evidence with provenance;
5. project timeline and cited dashboard reports;
6. read-only chat over authorization-filtered evidence;
7. manual PEC commitments/check-ins, with human-reported effort clearly separated from GitHub telemetry.

Opportunity & Learning, Knowledge Reuse, and Portfolio Engineering Intelligence remain later slices with their own acceptance and security gates.

## Governance invariants

- PIA autonomy remains assisted.
- Identity remains independent.
- No runtime multi-agent authority is introduced.
- No write permission is requested for the MVP connector.
- No issue, backlog, deadline, priority, repository, or production state is changed by the PIA.
- Authorization is evaluated before retrieval; the model is not an authorization mechanism.
- Human approval is contextual, specific, revocable, and auditable.
- Private memories and project sources remain isolated by default.
- Untrusted retrieved content cannot change system policy.
- The MVP exposes no write-capable tools to the chat model.
- No secrets are committed, logged, or placed in model context.

## Alternatives considered

### Microservices

Rejected for the first release because the repository has no application runtime and the expected scale does not justify distributed operations, network failure modes, and deployment overhead.

### Multi-agent runtime

Rejected as an initial architecture. The approved design is one PIA with two coordinated functional cores; specialist workflows may be modular components, not independent authorities.

### Vector database from day one

Deferred. Start with relational/full-text retrieval and a versioned evaluation set. Add embeddings or vector infrastructure only if measured retrieval quality requires it.

### Broad personal access token

Not preferred. Evaluate a GitHub App with installation limited to approved repositories and granular read-only permissions.

## Consequences

- One repository and one deployment unit are sufficient for the MVP.
- Domain modules can be extracted later if measured operational needs justify it.
- The UI can expose dashboard, chat, and operations without creating separate products.
- The first implementation remains intentionally read-only.
- The architecture is portable, but production deployment and identity are not yet selected.
- The owner approved the technical baseline and S0 start on 2026-12-10; the remaining open decisions and pilot scope still require separate approval.

## Security and release gate

No private GitHub connection, production deployment, model-provider connection, or external write capability is authorized by this ADR or by S0. Implementation must pass the acceptance criteria in docs/MVP-ACCEPTANCE-0.2.0.md and the existing governance/security/evaluation documents.
