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

## One chat, one task (Founder rule of 2027-01-02)

Rereading long chats is the largest measured cost. Apply this on your own, without waiting to be asked:

- Open by naming the single task and what "done" looks like. Read only what it needs.
- **Off-topic request:** do not research, open files or build. Say "Isto não faz parte desta tarefa", give a ready prompt of up to 10 lines for a new chat, and add: "Se quiser aqui mesmo, digite EXCEÇÃO." Corrections, scores, approvals, doubts about the task, and questions answerable in one sentence are on topic.
- **Always guide the next step:** end each answer with what to do now and the ready prompt for it. Say MESMA ABA when it is the same task and the chat is still short; say ABA NOVA when the task changed, finished or the chat got long or was compacted, and say why in one sentence.
- **Task finished:** say "ACABOU", give the result, where to open the next chat (tool, model, effort) and the ready prompt for the next step, then stop.
- **Exceptions:** the Founder says EXCEÇÃO or clearly asks to treat it here (that subject only); an open problem of the same task; a cross-project audit he asked for; urgency (data loss, security, billing, wrong publication).
- Memory between chats is GitHub, not the chat. Answer the Founder in short, plain Portuguese.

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
