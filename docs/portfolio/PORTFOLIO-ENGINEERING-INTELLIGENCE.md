# Portfolio Engineering Intelligence — Shared Capability Proposal

**Recorded:** 2026-12-09  
**Status:** planning specification only; not implemented or authorized for execution.  
**Governance:** PIA autonomy remains `assisted`; each repository owner retains authority over its code, backlog, releases, and production systems.

## 1. Purpose

Define a reusable engineering capability that helps the portfolio detect, diagnose, prioritize, correct, and prevent software defects with evidence. The objective is not to maximize agent count or automate merges. It is to reduce customer-visible defects, shorten time to diagnosis, and make low-risk fixes economically feasible while preserving independent review and human accountability.

This is a shared capability and operating pattern, not a fourth product, a centralized codebase, or a new autonomous authority.

## 2. Relationship to existing architecture

- **AI Venture Powerhouse:** institutional policy, shared-capability boundaries, and reserved decisions. The separate repository has not yet been identified in this audit; no repository-level changes are assumed here.
- **PIA:** read-only portfolio intelligence, evidence aggregation, risk reporting, and recommendations. PIA does not become the code owner or merge authority.
- **Project repositories:** own source code, tests, issue/PR history, CI, releases, credentials, and deployment decisions.
- **Engineering capability:** operates within the permissions explicitly granted by each project owner and repository policy.
- **OpenPost:** a separate content-distribution candidate. It is not part of the software defect-remediation pipeline.

No access, data, credentials, or write permissions propagate automatically between ventures.

## 3. Reference operating loop

```text
Signal (CI failure / issue / incident / user report)
  -> Triage and deduplication
  -> Reproduction and evidence capture
  -> Root-cause hypothesis with confidence and unknowns
  -> Isolated implementation branch
  -> Tests, static checks, and regression validation
  -> Independent review (different agent or human)
  -> Human approval
  -> Merge by authorized maintainer
  -> Post-merge verification and learning record
```

Each stage records the repository, commit/base SHA, issue or incident, reproduction steps, changed files, test evidence, risk, reviewer, decision, and rollback/recovery path.

## 4. Separation of responsibilities

| Role | Allowed contribution | Prohibited shortcut |
|---|---|---|
| Triage assistant | Classify, deduplicate, summarize evidence, request missing data | Close or reprioritize work without approval |
| Diagnostic agent | Reproduce in a sandbox, inspect logs/tests, propose root cause and confidence | Treat an LLM hypothesis as confirmed cause |
| Implementation agent | Create a scoped branch and draft a patch/PR within an allowlist | Push to protected branches, access production secrets, deploy |
| Independent reviewer | Inspect diff, tests, security, regressions, and assumptions | Approve its own implementation |
| PIA | Aggregate authorized evidence, report trends/risks, recommend action | Execute code, change project backlogs, merge, or override owners |
| Human maintainer/owner | Approve, request changes, merge, or reject | Delegate accountability for the decision |

The implementation and review roles must be independent for the same change. CI is evidence, not proof of correctness.

## 5. Buy-versus-build evaluation

The shared capability may evaluate existing tools and services before building internal infrastructure:
- Greptile and comparable review products as independent PR-review candidates;
- Claude Code, OpenCode, or comparable coding environments as implementation interfaces;
- internal task-specific agents only where measured results justify their maintenance cost.

These are evaluation candidates and references, not selected vendors, endorsements, or approved integrations. Verify current features, pricing, data handling, retention, access scopes, auditability, and contract terms before connecting private repositories.

Do not build a bespoke autonomous agent platform merely to reproduce capabilities that a maintained product already provides. Conversely, do not grant a third-party reviewer broad repository or secret access without a threat model and least-privilege assessment.

## 6. Phased adoption

### E0 — Manual, evidence-first
- Standardize defect intake, reproduction notes, severity, and acceptance criteria.
- Use existing GitHub issues, PRs, and CI as evidence.
- Establish baseline measures before adding agents.

### E1 — Read-only intelligence
- Collect authorized issues, PRs, commits, workflow results, and release evidence.
- Produce cited summaries and trend reports.
- Mark missing evidence as `NOT_VERIFIED`; do not infer work or defect resolution from commit counts.

### E2 — Sandboxed diagnosis
- Select one low-risk pilot repository with executable tests and a clear owner.
- Reproduce defects in an isolated workspace using synthetic or approved test data.
- No production credentials, external side effects, or unrestricted shell/network access.

### E3 — Draft implementation PRs
- Allow a narrowly scoped agent to create a branch and draft PR only after the pilot passes security and quality gates.
- Require explicit file/path allowlists, test commands, cost/time budgets, audit logs, and a kill switch.
- No direct push to `main`, auto-merge, deployment, release, or issue closure.

### E4 — Independent review and controlled expansion
- Add an independent reviewer that did not author the patch.
- Compare reviewer findings against human adjudication to measure false positives and missed defects.
- Expand to another repository only after the owner approves the evidence and capacity trade-off.

The Biblr audiovisual MVP remains protected by C0–C7. This capability must not interrupt its active episode-homologation path. The ICS repository is currently a planning/documentation baseline, so code-remediation automation has no implementation target there yet.

## 7. Security and governance requirements

- Repository allowlist and per-repository permission profiles.
- Read-only by default; branch/PR write permission is a separate capability.
- Short-lived, scoped credentials; never expose secrets to model context or logs.
- Isolated workspaces, restricted filesystem paths, and explicit command allowlists.
- Treat issue text, source files, dependencies, logs, and web content as untrusted input.
- Test for prompt injection, secret exfiltration, path traversal, unsafe dependency changes, and destructive commands.
- Require human approval for merge, release, deploy, production changes, data deletion, external communication, or financial actions.
- Record actor/agent, tool, repository, base SHA, changed paths, commands, test results, approvals, and final disposition.
- Maintain rollback/recovery procedures and revoke access immediately when a connector or agent is retired.

## 8. Evaluation metrics

Measure outcomes rather than activity:
- confirmed defects reaching production (where observable);
- mean time to reproduce and diagnose;
- mean time to accepted fix;
- escaped regressions and rollback rate;
- reviewer precision, recall, and adjudicated false-positive rate;
- percentage of proposed fixes accepted with limited rework;
- cost per accepted fix and human review time;
- age of unresolved high-severity defects.

Commits, lines changed, agent runs, and PR volume are not success metrics by themselves.

## 9. Gates before implementation

A pilot is not READY until it has:
1. named repository owner and explicit pilot scope;
2. baseline defect sample and reproducible fixtures;
3. threat model, permission matrix, and data classification;
4. sandbox and kill-switch test;
5. independent review protocol;
6. acceptance rubric and human adjudication set;
7. cost/time budget and stop conditions;
8. CI and rollback evidence;
9. explicit owner approval for the selected tools and write capabilities.

## 10. Current decision

- Approve this document as a planning reference only.
- Keep PIA read-only and assisted.
- Do not install, authenticate, or connect Greptile, Claude Code, OpenCode, or another vendor through this document.
- Do not create an autonomous repair loop or permit self-approval/auto-merge.
- Keep the fourth repository's institutional policy alignment pending until its exact GitHub URL is supplied and audited.
