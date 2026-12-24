# ICS Data Intelligence Pilot 001 — PIA Oversight Handoff

> **Direção anterior, preservada como histórico.** O papel vigente do PIA está no [mandato](../audits/enterprise-360/MANDATE.md); em caso de conflito, vale o mandato.

**Status:** PLANNED — oversight specification only; no integration implemented  
**Source venture:** Intelligence Commerce Studio (ICS)  
**Portfolio owner:** Mayerikson  
**PIA role:** read-only portfolio oversight and evidence-aware reporting  
**Cross-portfolio reference:** ADR-007 — Cross-Portfolio Knowledge Reuse

## 1. Purpose

Track the owner-approved ICS Data Intelligence Pilot 001 as a portfolio commitment without making PIA a data processor for raw ICS commercial data.

The pilot evaluates selected capabilities from [Business Science AI Data Science Team](https://github.com/business-science/ai-data-science-team) through a separate Python service. ICS remains the system of record for its products, affiliate reports, content, approvals and commercial results.

## 2. PIA scope

PIA may, after explicit owner approval and only when its own identity/authorization gate is implemented:

- track the pilot's status, milestones, blockers, budget and decisions;
- receive a sanitized milestone report;
- summarize approved aggregate indicators and their limitations;
- compare planned vs actual effort and record the owner GO / REVISE / STOP decision;
- identify cross-portfolio lessons only as abstract, sanitized methods with provenance and contextual validation.

PIA must not:
- connect directly to the ICS Data Intelligence Service in this phase;
- receive raw affiliate exports, row-level performance records, affiliate tracking URLs, account IDs, credentials or customer data;
- query ICS or OpenPost databases;
- write to ICS backlog, product scorecards, approvals or publication state;
- infer sales, profitability or causal uplift from views/clicks or small samples;
- share ICS information with Biblr or another venture.

## 3. Approved reporting contract (manual first)

A report may be provided to PIA only by the owner or an explicitly authorized ICS supervisor. Use a sanitized summary containing:

- `pilot_id`: ICS-DI-PILOT-001;
- `reporting_window`: start/end dates and timezone;
- `status`: PLANNED / IN PROGRESS / BLOCKED / IN REVIEW / DONE / DEFERRED;
- `milestone`: current phase P0–P6;
- `budget_incremental_brl`: actual amount; expected ceiling R$ 0;
- `technical_gate_status`: pass/fail/not-run for each gate;
- `dataset_completeness`: aggregate percentages/counts only;
- `insight_review`: number reviewed and aggregate usefulness rating;
- `commercial_metrics`: only owner-approved aggregates, with source and capture date;
- `risks_blockers`: sanitized descriptions;
- `owner_decision`: GO / REVISE / STOP, date and rationale;
- `provenance`: ICS document/report reference and source timestamp.

Do not include product-level raw rows, marketplace account identifiers, private affiliate links, buyer-level records, credentials or personal data. If a metric cannot be safely sanitized or its source is unclear, omit it and mark UNKNOWN.

## 4. Authorization and security gates

The PIA baseline currently records S0 as a software foundation, not an operational integration platform. Its README states that authentication, authorization and connectors are not yet implemented; S1 must establish identity and isolation before private data connectors.

Therefore:
1. No PIA connector or scheduled sync is authorized by this handoff.
2. Manual owner-provided sanitized reports are the only permitted pilot oversight path.
3. Any future connector requires a separate ADR/issue, explicit venture-specific grant, least-privilege scope, audit, retention/deletion rules, and security/evaluation tests.
4. Cross-venture reuse follows ADR-007 and the PIA Security & Privacy standard: deny raw sharing by default; share only authorized, sanitized abstractions with provenance and destination-context review.

## 5. PIA evaluation criteria

- Correctly distinguish PLANNED, IN PROGRESS, BLOCKED, IN REVIEW and DONE.
- Every status claim links to an ICS source reference and capture date.
- No raw ICS data or secrets appear in PIA fixtures, logs, memory or reports.
- Missing/stale data is labeled UNKNOWN or STALE, not inferred.
- PIA does not alter ICS commitments or close ICS work.
- No cross-venture leakage in adversarial tests.
- PIA does not claim commercial success without verified approved/paid commissions and relevant cost data.

## 6. Handoff to the PIA AI

Read first:
1. `README.md`
2. `docs/decisions/ADR-007-CROSS-PORTFOLIO-KNOWLEDGE-REUSE.md`
3. `docs/governance/SECURITY-PRIVACY.md`
4. `docs/portfolio/PORTFOLIO-EXECUTION-CONTROL.md`
5. This document.

Next actions:
- Record ICS-DI-PILOT-001 as a planned portfolio initiative.
- Request only owner-approved sanitized status summaries.
- Keep the pilot out of automated PIA ingestion until S1 identity/authorization is complete.
- Update this handoff with exact source dates, decisions and evidence at each portfolio review.

**Not done:** no connector, API client, scheduler, raw data ingestion, cross-venture sync or autonomous write has been implemented or authorized.
