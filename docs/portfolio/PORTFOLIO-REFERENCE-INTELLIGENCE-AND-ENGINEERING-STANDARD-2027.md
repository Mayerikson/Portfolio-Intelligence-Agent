# Portfolio Reference Intelligence & AI Engineering Standard — 2027

**Status:** documented proposal; no runtime, automation, financial execution, or agent permissions are implemented by this document.  
**Owner:** portfolio owner  
**Timezone:** America/Sao_Paulo  
**Related contract:** [Portfolio Execution Control 2027](PORTFOLIO-EXECUTION-CONTROL.md)

## 1. Purpose

Preserve the owner's references, translate useful ideas into testable management principles, and establish a common engineering and governance baseline for projects in the portfolio. This document is a research and decision framework, not an endorsement of every claim made by a referenced creator or publication.

The PIA remains an institutional intelligence and advisory layer. It organizes evidence, compares options, records decisions and recommends trade-offs; the owner retains decision authority. Ventures remain independent and must not expose raw private data to other ventures.

## 2. Reference map

### 2.1 Capital allocation, investing and business discipline
- Bastter
- Arthur Asvindiksi
- Eduardo do Fundamental
- Fábio Holder

**Use in the company:** study long-term thinking, risk awareness, discipline, capital allocation, economic fundamentals and avoidance of decisions driven by noise. Translate investment concepts into business questions: where capital is committed, what return is expected, what downside is survivable, what evidence supports reinvestment, and when to stop funding an initiative.

Do not copy stock-selection advice into company operations or attribute a single identical investment strategy to these creators. Extract only principles that can be independently verified and adapted to the company's context.

### 2.2 Strategy, decision quality and organizational thinking
- Shane Parrish / Farnam Street
- Scott Galloway

**Use in the company:** decision-making under uncertainty, second-order effects, incentives, competitive dynamics, distribution, business model resilience and the cost of strategic choices. Convert insights into explicit assumptions, decision records and review dates.

### 2.3 AI, data science, product and technology signals
- Daily Dose of DS
- Elisa Terumi — Explorando a IA
- Stanford HAI
- Data Science Weekly
- Alex / Causal Python
- Thinking Machines Lab / Inkling
- OpenRouter State of AI
- Artificial Analysis

**Use in the company:** maintain a dated technology radar. Each signal must be classified as (a) announcement, (b) independent evidence, (c) reproducible test, or (d) validated production capability. Newsletter summaries and social posts are discovery inputs, not sufficient proof for architecture or purchasing decisions.

### 2.4 Product, business and organizational learning
- Product Compass / Paweł Huryn
- AI product engineering and embedded-agent practices
- Scott Galloway's market and competitive analysis

**Use in the company:** product discovery, customer problem definition, agent specification, product guardrails, distribution and measurable commercial outcomes.

## 3. Company-level capital allocation policy

Before moving an idea from IDEA to READY, record:

1. **Strategic fit:** which portfolio objective and venture does it serve?
2. **Customer evidence:** who has the problem, how often, and what evidence supports it?
3. **Economic model:** expected revenue, variable cost, gross margin, acquisition cost, support burden and cash requirement.
4. **Opportunity cost:** what committed work will be delayed or displaced?
5. **Downside:** maximum cash/time exposure, legal/platform dependency, operational risk and exit path.
6. **Experiment:** smallest test that can disprove the hypothesis, budget cap, duration and success/failure threshold.
7. **Decision:** proceed, revise, defer or reject, with owner and review date.

### 3.1 Portfolio constraints currently recorded
The current 2027 planning baseline in PEC is:
- Revenue target: BRL 5,000 gross monthly by December 2027.
- Incremental cash budget: BRL 0/month at baseline.
- Capacity planning baseline: 25 hours/week (within a 20–30 hour range).
- Allocation: ICS 12 h/week; Biblr 7 h/week; PIA 3 h/week; buffer/review 3 h/week.
- Priority: ICS as revenue engine; Biblr as media/service asset; PIA as portfolio intelligence and control.

These are planning commitments, not proof of achieved revenue or completed hours. Any change requires an explicit owner trade-off under PEC.

### 3.2 Financial and operational metrics
Use deterministic calculations and source-backed inputs. Candidate measures:
- Revenue, gross margin and contribution margin.
- Cash burn and cash runway where applicable.
- Customer acquisition cost and payback where measurable.
- Revenue concentration and customer retention.
- Cost per workflow, cost per qualified lead and cost per approved asset.
- Return on time invested and opportunity cost.
- Forecast versus actual, with assumptions and uncertainty visible.

Do not treat vanity metrics, unverified market-size claims or model-generated estimates as realized business performance.

## 4. Common AI Engineering Harness

### 4.1 Standard workflow
1. **Research:** inspect the problem, codebase, logs, constraints and evidence.
2. **Specification:** create a Design Doc or Task with scope, non-goals, acceptance criteria, risks and test plan.
3. **Plan:** identify affected modules, interfaces, data migrations, dependencies and rollback path.
4. **Implement:** work in an isolated branch with bounded tools and explicit task context.
5. **Verify:** run targeted tests, regression tests, static checks and security checks.
6. **Independent review:** reviewer agent/person checks requirements, security, correctness, maintainability and scope drift. The implementing agent cannot approve its own work.
7. **Pull Request:** summarize changes, evidence, test results, risks and known gaps.
8. **Human gate:** owner/reviewer approves merge and any production-impacting action.
9. **Release and observe:** deploy through existing release controls, monitor agreed metrics and rollback on defined triggers.

### 4.2 Agent Card (required before building an embedded or privileged agent)
Every agent specification must declare:
- Job, users, business owner and accountable human.
- Data it may read and the tenant/user boundary.
- Tools available, classified as read, propose, write or destructive.
- Parameters injected by trusted application code rather than chosen by the model.
- Explicitly forbidden actions.
- Approval requirements and escalation path.
- Per-run/per-user cost, token, time, retry and rate limits.
- Evaluation dataset, acceptance thresholds, abstention behavior and audit events.

### 4.3 Guardrails enforced in code
Prompts are not security boundaries. Enforce in application code:
- Least-privilege tool allowlists.
- Authenticated user/tenant identity and server-pinned identifiers.
- Schema validation, authorization checks and idempotency.
- Read-only default; writes require specific authorization.
- Human confirmation for sensitive, financial, external or irreversible actions.
- Separate implementer and reviewer roles.
- Kill switch, rate limits, budget ceilings and bounded retries.
- Audit logs without secrets or unnecessary personal data.
- Prompt-injection defenses for retrieved documents and tool outputs.

### 4.4 Context and knowledge governance
- Keep project-specific instructions and data in the owning repository.
- Share only sanitized reusable patterns across ventures.
- Record source, date, license/rights, version and validation status.
- Distinguish evidence, inference, hypothesis and decision.
- Do not store private chain-of-thought; store concise rationale, evidence and outcomes.
- Avoid passing credentials to general-purpose agents; use scoped, revocable credentials and secret stores where integration is explicitly approved.

## 5. Cost and performance accounting

Every AI workflow should meter, where available:
- Tenant/project, workflow and task ID.
- Provider/model/version.
- Input, cached-input and output tokens.
- Request count, retries, latency and failures.
- Estimated and reconciled actual cost.
- Result quality, approval/rejection and rework.
- Cache hit rate and fallback use.

Track cost per successful/approved outcome, not only cost per token. Compare local inference and hosted APIs on quality, latency, memory/compute, operational burden, privacy and total cost. Local execution is not automatically cheaper.

## 6. Evaluation and experimentation

- Define a baseline before changing a workflow.
- Use representative, versioned evaluation cases.
- Measure precision/recall or task-specific quality, calibration and abstention.
- Use controlled experiments when the decision requires causal evidence.
- Track long-term effects and guard against Simpson's paradox and selection bias.
- Separate correlation, model judgment and causal claims.
- Do not promote a capability based only on a successful demo.

## 7. Observability and operating metrics

Minimum cross-project indicators:
- Delivery: lead time, cycle time, deployment frequency and failed-change rate.
- Reliability: incident rate, MTTR, regression/reopen rate.
- Agent quality: task success, human override, unsafe-action attempt, abstention and reviewer disagreement.
- Economics: cost per run, cost per accepted result and cost per customer outcome.
- Portfolio: planned versus actual capacity, milestone evidence, revenue/margin evidence and displaced commitments.

Use PostHog and BetterStack as candidate tools where they fit; do not introduce them without checking existing telemetry, data handling and cost.

## 8. Adoption map

| Portfolio asset | Applicable parts | Boundary |
|---|---|---|
| PIA | portfolio intelligence, decision records, opportunity scoring, evidence and PEC | Read/recommend by default; no autonomous portfolio changes |
| ICS | market/product intelligence, content workflows, offer economics, agent cards and evals | Commercial validation first; no autonomous spend or transactions |
| Biblr | research provenance, image/media provider adapters, editorial gates and production observability | Protect C0–C7 MVP; new media capabilities remain post-MVP unless a gate is blocked |
| digisystem-jobs-engine | engineering harness for maintenance, tests and release review | Preserve current job collection and publication behavior; no unrelated product expansion |

## 9. Promotion gates for new ideas

Every new tool, model or workflow moves through:
- **IDEA:** captured with source and initial relevance.
- **RESEARCH:** official docs, rights, costs, limits and alternatives checked.
- **EXPERIMENT:** isolated, bounded test with budget and success criteria.
- **READY:** evidence, security, economics, owner and acceptance criteria approved.
- **IN PROGRESS:** implementation authorized and assigned.
- **REVIEW:** independent checks and human approval.
- **DONE:** outcome verified with evidence.

A link, newsletter, benchmark or vendor claim alone never moves an item to READY.

## 10. Source and provenance policy

Maintain a source register with URL, publisher/author, publication date, access date, claim extracted, confidence, license/usage constraints and affected decision. Preserve original wording when capturing a claim; separate the team's interpretation from the source.

**Decision status:** this standard records the intended operating model and research references. It does not authorize new agents, integrations, production writes, purchases, advertising spend, or changes to project priorities.
