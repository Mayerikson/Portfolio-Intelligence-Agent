# Portfolio Agent Preflight — Portfolio Intelligence Agent

This repository is governed by the portfolio-wide execution policy maintained in AI Venture Powerhouse.

Before starting any work, read:
- [AVP AGORA.md](https://github.com/Mayerikson/ai-venture-powerhouse/blob/main/portfolio/AGORA.md): active deliveries, limits and decisions in force, on one short page.
- This repository's README.md and the current state at the top of docs/project/PROJECT-HANDOFF.md.

Before changing state or priority, also read the AVP [Focus Lock](https://github.com/Mayerikson/ai-venture-powerhouse/blob/main/portfolio/FOCUS-LOCK-AND-DELIVERY-CONTROL.md) and the delivery entry in [active-delivery.yml](https://github.com/Mayerikson/ai-venture-powerhouse/blob/main/portfolio/active-delivery.yml).

Keep at most three open pull requests in this repository. Merge or close each one with a written reason; before opening another, ask the Founder to decide on one.

## Current portfolio constraint

Portfolio WIP limit is one principal delivery. Read AGORA.md for the active deliveries and the recorded exceptions; do not copy it here or infer priority from historical local records. PIA is frozen for principal feature development.

Preserve PIA's current roadmap, S0-S2 evidence, PostgreSQL validation status and pending owner decisions. Do not start new principal features, create unrelated issues/branches/PRs or change project priorities unless the Founder explicitly reprioritizes.

Urgent security incidents, data loss/corruption, production outages or immediate legal/compliance risks must be escalated.

## Required preflight and handoff

At task start, report active delivery ID/status, classify the request as IN-SCOPE, CAPTURE-ONLY, URGENT-EXCEPTION or OWNER-REPRIORITIZATION, and name exactly one next action.

Capture future ideas centrally without implementation. Only the Founder can reprioritize. If central state conflicts with local project documentation, preserve both and request reconciliation; do not silently rewrite the roadmap.

At session end, update docs/project/PROJECT-HANDOFF.md with changes, commits, tests, evidence, limitations, approvals and exactly one next action. Update central YAML only when portfolio state actually changes and regenerate the central board.

This file is agent guidance, not a security boundary. Follow branch protection, required checks and explicit owner approvals.

## Mandate

PIA is independent assurance: it audits, recommends and revalidates. Read the [mandate](docs/audits/enterprise-360/MANDATE.md) and the [audit kit](docs/audits/enterprise-360/README.md).

- Fix the audited commit before reading. Never write to audited repositories or run their code without explicit authorization.
- Findings, filled reports and private data never enter this public repository.
- Whoever corrected a finding does not revalidate it.
- S0–S2 is preserved and frozen. No new product features, connectors, agents, databases or dashboards.

## GEL V1.0 — Entry and exceptions
Before any mutation, including direct repository entry, apply the current [AVP Focus Lock](https://github.com/Mayerikson/ai-venture-powerhouse/blob/main/portfolio/FOCUS-LOCK-AND-DELIVERY-CONTROL.md) entry and exception rules. Resolve canonical SHA, current authorization, WIP, scope, target checkpoint, classification and exactly one next action. Read-only inspection remains permitted within access and confidentiality limits. If authority is unavailable or contradictory, stop mutations and escalate. Direct entry with successful preflight needs no exception. Genuine exceptions require mandatory justification/comment, evidence, risk, alternatives, scope, resource ceiling, explicit Founder approval reference, expiry, result and reconciliation in existing records. No automatic spend, merge or priority change. Use [COMECE POR AQUI](https://github.com/Mayerikson/ai-venture-powerhouse#readme) and [Session Continuity](https://github.com/Mayerikson/ai-venture-powerhouse/blob/main/portfolio/SESSION-CONTINUITY-PROTOCOL.md) for exact portable next prompts; if persistence is not authorized or available, report NOT_PERSISTED. A prompt is not authority. This is procedural guidance, not technical enforcement.
