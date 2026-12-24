# Portfolio Execution Control (PEC) — Operating Contract 2027

> **Histórico desde 24/12/2026.** O controle de execução pertence ao AVP: [estado canônico](https://github.com/Mayerikson/ai-venture-powerhouse/blob/main/portfolio/active-delivery.yml). Metas, horas e prioridades abaixo não valem mais. O PIA segue o [mandato](../audits/enterprise-360/MANDATE.md).

**Owner:** portfolio owner  
**Timezone:** America/Sao_Paulo  
**Status:** approved for planning; no autonomous enforcement or background monitoring is implemented by this document.

## 1. Operating principle
PEC is a lightweight execution-control capability coordinated by PIA. It is not a fourth project, a punitive productivity tracker, or an autonomous manager. It makes commitments visible, compares planned work with evidence of completed work, flags deviations, and asks for an explicit trade-off before priorities change.

PIA may recommend, report, remind, and prepare changes. It must not silently rewrite project priorities, close tasks, change deadlines, or commit the owner to new work.

## 2. Portfolio strategy baseline
- 2027 December gross monthly revenue target: BRL 5,000.
- Initial incremental cash budget: BRL 0/month.
- Commercial model: hybrid (own products, services, and later technology subscriptions only after validation).
- Risk posture: moderate.
- Available capacity: 20–30 hours/week; planning baseline is 25 hours/week.

Portfolio roles:
- **ICS — primary revenue engine:** validate an offer and a repeatable commercial workflow.
- **Biblr — media/service asset:** complete and validate the audiovisual MVP, then test a paid production service and owned-media revenue without assuming platform monetization.
- **PIA — portfolio control and intelligence:** monitor the portfolio, maintain decisions and provide execution reports; no direct revenue target in the initial plan.

### Weekly capacity allocation (25-hour baseline)
| Workstream | Hours/week | Share | Protected outcome |
|---|---:|---:|---|
| ICS | 12 | 48% | Market/product/content workflow and commercial validation |
| Biblr | 7 | 28% | Progress through existing C0–C7 audiovisual MVP gates |
| PIA | 3 | 12% | PEC, read-only portfolio visibility and decision records |
| Buffer / review | 3 | 12% | Unexpected work, weekly review and recovery |
| **Total** | **25** | **100%** | |

For 20 or 30 available hours, scale the blocks proportionally while preserving the priority order. Do not consume buffer by default. This is a planning baseline, not a claim that hours have already been completed.

## 3. Commitment hierarchy
Every active commitment must have a stable ID, owning repository, one-sentence outcome, priority, planned start and due/review date, estimated effort, weekly time budget, acceptance criteria, evidence required, dependencies, blocker, status, and owner decision for any scope/date change.

Allowed statuses: PLANNED, IN_PROGRESS, BLOCKED, DONE, DEFERRED, CANCELLED.

Only one primary deliverable may be active per project at a time. Supporting tasks are allowed, but no more than one major deliverable should compete for the same focus block.

## 4. Daily control loop (5–10 minutes)
**Start of day:** read weekly commitments; select one primary outcome and at most two supporting tasks; confirm the focus block; check overdue commitments and blockers; capture new ideas in the idea inbox rather than switching immediately.

**End of day:** record planned tasks; actual result and evidence (commit, PR, rendered asset, validated offer, customer conversation, sales record, or concise work note); actual hours by project; status and reason for any miss; blocker/decision needed; next action and revised estimate.

No evidence means NOT_VERIFIED, not automatically DONE. A GitHub commit alone is not proof of business value; commercial outcomes require sales, customer, margin or experiment evidence.

## 5. Weekly review
Once per week, run a 20–30 minute portfolio review: compare planned vs actual hours; review completed and overdue deliverables; review ICS funnel and revenue evidence; review Biblr MVP cycle/gate; review PIA usefulness; select next week's one primary outcome per project; keep, reduce, pause or reassign work only with an explicit decision.

Preserve ICS-first priority and protected Biblr progress unless the owner approves a trade-off.

## 6. Anti-dispersion guardrail
When a new idea appears during a committed work block: capture it in the idea inbox; label it IDEA, not READY; do not open a branch or implement immediately; revisit it at weekly review; promote only if it supports a current goal or the owner explicitly replaces an existing commitment.

An idea may interrupt only for a genuine blocker, security issue, data-loss risk, deadline with material consequences, or explicit owner override.

## 7. Anti-hyperfocus guardrail
Compare actual hours against weekly allocation. Flag possible over-concentration when a project exceeds its weekly allocation by more than 25% AND another project's protected block or deliverable is missed or displaced.

This is a warning, not a diagnosis. Ask the owner whether to stop, continue with an explicit trade-off, or reschedule the displaced commitment. Do not infer effort from GitHub activity alone.

## 8. Alert thresholds and recovery
| Condition | Alert | Required response |
|---|---|---|
| Due date approaching and no evidence of progress | YELLOW | Confirm next action and blocker |
| Commitment missed once | YELLOW | Record reason and revised estimate |
| Same commitment missed on two consecutive reviews | RED | Reduce scope, move date, or pause with owner decision |
| Project exceeds weekly allocation by >25% and displaces another project | FOCUS_DRIFT | Explicit stop/continue/reschedule decision |
| New task added without removing or deferring another task | SCOPE_CREEP | Reject or require a trade-off |
| No daily check-in | NO_DATA | Request a short update; do not assume failure |

No automatic punishment, task deletion, branch protection change, or hard lockout. The guardrail is a decision gate: work cannot be considered a new commitment until the trade-off is recorded.

## 9. Daily and weekly report format
**Daily:** date; reporting completeness; primary commitment and expected evidence; completed/partial/blocked/not verified; actual hours by ICS/Biblr/PIA/buffer; overdue commitments and age; focus drift, scope creep and unresolved decisions; one recommended next action. When AI is used materially, also record project/task, provider/model/version, usage units when available, estimated versus billed cost, retries/fallbacks and output status.

**Weekly:** planned vs actual hours and variance; commitment reliability; deliverable progress by project; revenue, orders, leads, conversion and contribution margin where available; AI/model usage and cost by project when available; cost per accepted deliverable or business result; blockers and carry-over work; scope changes; next week's capacity and three project outcomes.

Reports must distinguish measured facts, owner-provided updates, inferred risks and missing data. Never fabricate activity or treat missing telemetry as proof of inactivity.

## 10. Revenue and execution scorecard
Track gross revenue vs 2027 target; contribution margin after variable costs and payment fees; sales/paid engagements and refunds; leads and conversion where measurable; hours spent by project; outputs delivered; weekly commitment reliability; unplanned work and scope changes.

Do not optimize vanity metrics (commits, lines of code, number of agents, prompts or issues) at the expense of customer value and revenue evidence.

### AI unit economics and token governance

For material model-assisted workflows, record the model/provider and version, task, usage units (for example input/output tokens when exposed), estimated cost, actual billed cost when available, latency, errors, retries, fallback events and the accepted output or business result. Distinguish `UNKNOWN`, estimated and billed values; do not report unavailable usage as zero.

Evaluate cost per accepted result alongside quality, reliability, privacy and human review effort. A cheaper model or gateway is not a win if it increases rework, false approvals, latency or risk. Compare alternatives on a fixed task set and preserve a deterministic baseline where practical.

Free tiers are not a zero-risk or guaranteed-capacity strategy: quotas, rate limits, terms and retention can change. Do not send private/customer data to an unreviewed provider. No paid API, subscription, hosting, model gateway, provider switch or automatic fallback to a new provider is authorized by this section; require owner approval, a documented business case, data-handling review, budget ceiling and stop condition first.

## 11. Implementation phases
### PEC-P0 — Manual, immediately usable
- Create a single weekly commitment register in PIA.
- Create daily check-in and daily report templates.
- Create weekly review template.
- Record baseline allocation and alert thresholds.
- Use GitHub issues/PRs as evidence, not as a complete time tracker.

### PEC-P1 — Assisted reporting
- Read-only GitHub collection for issues, PRs, commits and project milestones.
- Combine repository evidence with owner-provided daily check-ins.
- Generate reports with citations and explicit NOT_VERIFIED states.
- Keep owner in control of status, deadlines and reprioritization.

### PEC-P2 — Reminders and controlled workflow
- Add scheduled daily reminder/report only after owner chooses a time and confirms delivery channel.
- Add weekly review reminder.
- Require explicit approval before creating, editing or closing issues or changing roadmaps.
- Maintain audit history and recovery path.

### PEC-P3 — Dashboard, only if useful
- Consider a small dashboard only after the manual/assisted process proves useful for at least four weekly cycles.
- No separate database/service until versioned files or existing project store are insufficient.

## 12. Acceptance criteria
- Daily check-in takes no more than 10 minutes; weekly review no more than 30 minutes.
- Each project has one visible primary outcome.
- Overdue commitments and missing evidence are visible.
- New ideas are captured without silently changing the plan.
- Over-concentration is flagged using owner-reported hours.
- No project silently consumes another project's protected capacity.
- Reports separate evidence, inference and missing data.
- AI usage, estimated cost and billed cost are distinguishable; cost is related to accepted outputs or business results when measurable.
- No external or repository write occurs without explicit approval.
- Process supports the 2027 BRL 5,000/month gross revenue objective without requiring paid infrastructure.

**Non-goal:** productivity surveillance, punitive scoring, automatic task mutation or rigid lockouts. PEC should restore deliberate control, not create another source of pressure.