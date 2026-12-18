# Portfolio Agent Preflight — Portfolio Intelligence Agent

This repository is governed by the portfolio-wide execution policy maintained in AI Venture Powerhouse.

Before starting any work, read:
- https://github.com/Mayerikson/ai-venture-powerhouse/blob/main/portfolio/active-delivery.yml
- https://github.com/Mayerikson/ai-venture-powerhouse/blob/main/portfolio/EXECUTION_BOARD.md
- https://github.com/Mayerikson/ai-venture-powerhouse/blob/main/portfolio/FOCUS-LOCK-AND-DELIVERY-CONTROL.md
- This repository's README.md and docs/project/PROJECT-HANDOFF.md.

## Current portfolio constraint

Portfolio WIP limit is one principal delivery. Read the canonical YAML for the current principal delivery; do not infer priority from historical local records. At the 2026-12-18 documentary preflight it was ICS-AFFILIATE-001 (ACTIVE), WIP=1. PIA is frozen/not active for principal feature development.

Preserve PIA's current roadmap, S0-S2 evidence, PostgreSQL validation status and pending owner decisions. Do not start new principal features, create unrelated issues/branches/PRs or change project priorities unless the Founder explicitly reprioritizes.

Urgent security incidents, data loss/corruption, production outages or immediate legal/compliance risks must be escalated.

## Required preflight and handoff

At task start, report active delivery ID/status, classify the request as IN-SCOPE, CAPTURE-ONLY, URGENT-EXCEPTION or OWNER-REPRIORITIZATION, and name exactly one next action.

Capture future ideas centrally without implementation. Only the Founder can reprioritize. If central state conflicts with local project documentation, preserve both and request reconciliation; do not silently rewrite the roadmap.

At session end, update docs/project/PROJECT-HANDOFF.md with changes, commits, tests, evidence, limitations, approvals and exactly one next action. Update central YAML only when portfolio state actually changes and regenerate the central board.

This file is agent guidance, not a security boundary. Follow branch protection, required checks and explicit owner approvals.

## Documentary mandate — 2026-12-18
The Founder authorized bounded supporting governance documentation (IN-SCOPE), not runtime expansion or delivery reprioritization. Read [audit kit](docs/audits/enterprise-360/README.md) and [mandate](docs/audits/enterprise-360/MANDATE.md). Future PIA role: audit, recommend, independently revalidate; report to AVP/Founder. Before any audit, obtain explicit read-only authorization, fix baseline SHA and use [session guide](docs/audits/enterprise-360/SESSIONS.md). Never write to audited targets or publish private findings to this public repo. Preserve existing S0–S2 and pending gates; migration/archival/S3/automation require subsequent decisions. During read-only audit, keep checkpoints privately outside targets; for authorized development follow the existing canonical handoff.