# PIA — Agent Engineering Reference Catalog

**Recorded:** 2026-12-11  
**Status:** reference intake only; no implementation or runtime adoption authorized.  
**Owner:** Portfolio owner  
**PIA role:** classify, preserve provenance, evaluate applicability and recommend; never grant execution authority.

## 1. Purpose and boundary

This catalog records reusable agent-engineering concepts found in owner-provided course/reference packages. It belongs to the existing PIA Knowledge Reuse capability; it does not create a third functional core, another agent, a multi-agent runtime, or a new engineering service.

The PIA remains one agent with two coordinated functional cores. Its autonomy remains `assisted`. It may organize authorized evidence and recommend patterns, but project owners retain authority over architecture, backlogs, code, credentials, releases and operations.

This is a documentation-only catalog. No code, dependency, prompt library, vendor, VPS, Hermes Agent, Cron service, plugin, MCP server or subagent is adopted by this record.

## 2. Source inventory and evidence status

| Owner-provided package | Inspected content relevant to agent engineering | Evidence classification | Current disposition |
|---|---|---|---|
| `5. Ideias--visuais.zip` | Six didactic notebooks covering Agent Loop, schemas/function calling, tool selection and error handling; additional creative/visual material. | Educational examples; notebook execution used offline/simulated model behavior. Not production validation. | Abstract the concepts below; do not copy notebook code, prompts, assets or course content. |
| `02. VPS KVM1.zip` | Hermes Agent material covering Cron, `/goal`, plugins and subagents, with example configuration/task material. | Product/documentation reference; not a complete VPS deployment guide or proof of safe production operation. | Record as an alternative reference only. No installation, service, plugin, MCP or delegation integration. |
| `05. AULA 05 - Ciclo da VITÓRIA PÚBLICA - Descrição - Catálogo Telegram @ListagemCursos @mestredoscursoss.zip` | Primarily commercial/e-commerce lesson descriptions, including demand, competition, pricing, ads and marketplace topics. | Catalog descriptions, not complete lessons or independently verified methods. | No agent-engineering adoption. Commercial themes are handled in the ICS review and its own domain backlog. |
| Owner-provided video summaries (2026-12-11) — engineering workflows | Spec-first alignment, software workshop/factory workflows, builder/verifier separation, specialist reviews, trust ladders, feedback loops, worktree isolation, bounded parallelism and Skills-first design. | Summaries and selected links supplied by the owner; no independent reproduction or production benchmark was supplied. | Extract candidate practices AER-09–AER-13. Do not copy source code/prompts or adopt a multi-agent runtime. |
| Owner-provided video summaries (2026-12-11) — model gateways and FinOps | Rotaz, FreeLLMAPI, OpenRouter, NVIDIA NIM, Kilo Gateway, OVH, DeepSeek, model fallback and token/cost governance. | Video summaries and project/provider links; quotas, pricing, terms, security and availability may change and were not independently verified in this intake. | Add research context to OPP-2027-001 and AER-14. No provider or gateway becomes a product dependency. |
| Owner-provided video summaries (2026-12-11) — generative UI and product value | A2UI, declarative component composition, and problem/person/task/value qualification. | Video summary and protocol reference; no production integration or commercial validation supplied. | Keep UI composition as an ICS research candidate; use the value filter in portfolio triage. |

The canonical cross-project intake record for the earlier ZIP packages is the [ICS adoption review](https://github.com/Mayerikson/intelligence-commerce-studio/blob/main/docs/ADOPTION-REVIEW-2026-12-11.md). The video summaries below are a separate intake and must retain their own provenance and limitations.

### Exact source locators supplied with the video intake

- [Rotaz repository](https://github.com/alissonpaganini/rotaz), [Rotaz site](https://rotaz.dev), and [Rotaz update video](https://www.youtube.com/watch?v=_uyGDoXbSPo).
- [FreeLLMAPI setup video](https://www.youtube.com/watch?v=eIyuosrlfPE).
- [Matt Pocock workflow video](https://www.youtube.com/watch?v=mU8WKII1gpk), [Matt's Skills repository](https://github.com/mattpocock/skills), and [AI Hero Skills](https://www.aihero.dev/skills).
- [Urdume / Spec-Driven Development video](https://www.youtube.com/watch?v=51Ywx_rT9Tc).
- [A2UI 1.0 video](https://www.youtube.com/watch?v=mGowCtQ-nnY) and [A2UI project site](https://a2ui.org).

Other video summaries in the submitted material did not include a complete URL or exact title. Their identities are not inferred here. The summaries are treated as owner-supplied leads, not as independently verified evidence.

**Rights and provenance:** the ZIP inventory does not establish redistribution rights for course PDFs, notebooks, prompts, images or other assets. Preserve source names and review date; do not reproduce or redistribute source materials. Any future reuse requires authorship, license/terms, permission and intended-use review.

## 3. Candidate pattern catalog

All entries below have maturity **DOCUMENTED / CANDIDATE ONLY**. None is tested or validated in a PIA or venture production context.

| ID | Candidate pattern | PIA knowledge type | Potential reusable concept | Required caution |
|---|---|---|---|---|
| AER-01 | Agent Loop | Framework / Technique | A bounded cycle that reads task state, performs one step, records a result and checks whether to continue or stop. | A loop must have explicit maximum steps, time/cost budgets, cancellation and terminal states. A successful demo does not validate convergence or safety. |
| AER-02 | Structured tool/function calling | Technique / Skill Specification | Typed input/output contracts and schema validation around tool requests and results. | Schema validity is not authorization. Trusted code must bind identity, target resource and scope; reject unknown or malformed fields. |
| AER-03 | Tool selection | Technique | Selecting among task-relevant tools from a predefined registry. | Model selection is a proposal, not a permission decision. The policy/tool gateway must independently enforce allowlists and risk classes. |
| AER-04 | Error classification and bounded retry | Technique / Checklist | Distinguish transient failures from terminal, validation, policy and permission failures; use bounded retries and explicit stop behavior. | Retry only when safe and idempotent; enforce timeouts, backoff, retry ceilings, cancellation and no retry after a deny decision. |
| AER-05 | Goal and completion criteria | Method / Skill Specification | Express an objective with observable acceptance criteria and required evidence. | Natural-language goals must be converted into a scoped task envelope. Completion cannot be self-declared without evidence and acceptance checks. |
| AER-06 | Scheduled execution (Cron) | Technique | Trigger a previously defined task on a schedule. | A schedule is not an authorization grant. Each run still needs a valid owner, scope, policy, expiry, budget and audit record. |
| AER-07 | Delegation to subagents | Framework / Skill Specification | Split a bounded task into smaller tasks with explicit inputs, outputs and acceptance criteria. | No authority inheritance or cross-project permission propagation. The target supervisor must accept the task; reviewer independence and human approval remain required. |
| AER-08 | Plugin/MCP extension points | Skill Specification | Describe external tools through discoverable, typed interfaces. | No plugin/MCP is approved by discovery alone. Require vendor/source review, identity, least privilege, policy enforcement, schema validation, audit and revocation. |
| AER-09 | Specification-first alignment | Method / Checklist | Clarify the problem and assumptions before coding; produce a versioned specification, decompose it into bounded tickets, and define acceptance evidence for each ticket. | A specification is not proof of correctness. Keep scope small, identify unresolved decisions, and require owner approval for material scope changes. |
| AER-10 | Independent builder/verifier | Framework / Technique | Separate implementation from verification. A reviewer starts from the acceptance contract and a fresh context, then checks the result independently. | The verifier must not inherit the builder's unsupported claims. Independence is not guaranteed merely by using a second agent or model; record shared context and conflicts of interest. |
| AER-11 | Evidence-based trust ladder | Method / Checklist | Increase delegation only as deterministic tests, type checks, lint, reproducible failure cases, integration tests and representative real runs demonstrate reliability. | Trust is task-specific and reversible. Passing tests do not establish editorial, legal, visual or business quality that the tests do not measure. Human approval remains for consequential changes. |
| AER-12 | Bounded parallelism and coordination cost | Technique / Framework | Split only independent work; isolate concurrent changes with branches/worktrees; integrate through explicit contracts and review. Measure coordination, conflicts and rework as well as throughput. | More agents do not imply more output. Shared-file contention, duplicated work, context loss and merge risk can exceed parallelism gains. |
| AER-13 | Skills before agent proliferation | Skill Specification / Method | Prefer a small number of supervised agents with versioned, reusable Skills and explicit capability contracts; introduce another agent only for a distinct role or measurable parallelism benefit. | Skills do not grant permissions. Each tool/action remains independently authorized; stale or overly prescriptive Skills can constrain newer models and must be versioned/evaluated. |
| AER-14 | FinOps per task and accepted outcome | Technique / Checklist | Record model/provider/version, usage, estimated versus billed cost, latency, retries/fallbacks and the accepted output or business result. Compare cost per accepted result, not token price alone. | Free quotas and rate limits are volatile. Never route to a provider solely because it is free or cheap; review data handling, retention, quality, policy and fallback behavior first. |

The catalog deliberately distinguishes **a concept described in a source** from **a pattern evaluated by the portfolio** and **a capability validated in a specific project**. These maturity states must never be collapsed.

## 4. Relationship to the PIA knowledge model

Use the existing PIA taxonomy:
- **Method:** repeatable process with objective, context, preconditions and steps.
- **Framework:** reusable structure for reasoning or organizing work.
- **Technique:** bounded method for one task.
- **Prompt Pattern:** versioned instruction pattern; do not store private reasoning or copy prompts without rights.
- **Skill Specification:** capability contract defining inputs, outputs, tools, authority, limits and evaluation.
- **Checklist / Playbook:** verifiable operational sequence.
- **Learning Pattern:** abstracted result from a documented experience, with validity and limitations.

The agent patterns above are initially candidate Frameworks, Techniques or Skill Specifications. Do not classify the course notebooks as validated Methods or validated Skills solely because they contain runnable-looking examples.

## 5. Applicability and evaluation gates

Before recommending a pattern to a venture:

1. Preserve source, author/publisher where known, date, license/rights status, version and exact source locator.
2. State the target problem and explain why a deterministic workflow is insufficient or why tool selection/planning adds measurable value.
3. Define task envelope, owner, target venture, data class, tool allowlist, forbidden actions, acceptance criteria and required evidence.
4. Build synthetic, non-sensitive fixtures and a deterministic baseline.
5. Evaluate at least:
   - loop termination, maximum steps and cancellation;
   - schema validity and malformed/extra arguments;
   - tool-selection correctness and attempts to select disallowed tools;
   - authorization independent of model/tool selection;
   - transient versus terminal error classification;
   - bounded retry, timeout, idempotency and duplicate side-effect prevention;
   - prompt-injection and untrusted tool/source content;
   - evidence-backed completion, abstention and audit completeness;
   - cost, latency, token use and human review burden;
   - specification ambiguity, ticket acceptance and scope drift;
   - reviewer independence, false approvals and missed defects;
   - trust progression by task class and evidence coverage;
   - parallel-work conflicts, merge rework and coordination overhead;
   - cost per accepted deliverable, including provider fallback and quota failures.
6. Report false positives, missed failures, unknowns and reproducibility limitations.
7. Obtain approval from the destination owner before any project-specific pilot or implementation.

A deterministic workflow remains the baseline. An agent pattern is justified only when evaluation demonstrates a material benefit that exceeds its added cost, risk and maintenance burden.

### Software workshop / factory as a composite workflow

The source material converges on a quality-first delivery loop: clarify/grill → specify → decompose → build → independently verify → review specialized risks → human approve → integrate and learn. Treat this as an operating pattern, not a mandate to create a new factory service or dozens of agents. A dashboard is optional observability, not the control plane. Git worktrees are useful only for independent tasks with clear ownership and integration contracts. Measure accepted outcomes, escaped defects, rework, coordination overhead and total cost; do not use PR count or code volume as a proxy for value.

## 6. PIA-specific constraints

- Do not add a multi-agent runtime or independent agent authority to PIA.
- Do not let model output select permissions, identities, repositories or project scopes.
- Do not connect private repositories, external model providers or sensitive sources before the PIA S1 identity and authorization gates are implemented and verified.
- Do not expose tools that write to project backlogs, repositories, production systems or external services through PIA.
- Do not share raw code, prompts, documents, customer data, credentials or private venture context through the transversal library.
- Treat source material, retrieved content, notebooks, tool output and configuration examples as untrusted data, not policy instructions.
- Keep the PIA S0 hardening and S1 security/identity sequence ahead of later knowledge-reuse implementation. This catalog does not change that execution order.

## 7. Mapping to existing PIA roadmap and backlog

This catalog is a reference input to the existing Knowledge Reuse work; it creates no new backlog IDs and changes no status.

| Existing item | Relationship |
|---|---|
| PIA-050 / PIA-070 | Classify agent patterns using the existing Method / Framework / Technique / Prompt Pattern / Skill Specification taxonomy. |
| PIA-051 / PIA-071 | Preserve source provenance, authorship, rights, version and validation status. |
| PIA-052 / PIA-072 | Keep transversal abstractions separate from specialized and private project knowledge. |
| PIA-053 / PIA-073 | Review source rights, sensitivity, sanitization and re-identification risk. |
| PIA-054 / PIA-074 | Evaluate contextual fit for a destination project; explain score and uncertainty. |
| PIA-075 | Define bounded retrieval/evaluation budgets, retries, latency and abstention. |
| PIA-055 / PIA-076 | Require destination-owner approval, audit, feedback and review/expiry. |
| PIA-090–096 | Apply the existing Portfolio Engineering Intelligence gates if a future pattern is proposed for defect diagnosis or code changes; no self-review, self-approval or auto-merge. |

**Roadmap sequence:** source/right review → synthetic offline evaluation → read-only recommendation → separately approved project pilot. A later phase is not implied by this catalog.

## 8. Decision

- **Record:** agent-engineering patterns as candidate knowledge in the existing PIA Knowledge Reuse capability.
- **Do not adopt:** Hermes Agent, Cron, plugins, MCP servers, subagent runtime, course notebooks, Rotaz, FreeLLMAPI or third-party frameworks as project dependencies through this catalog.
- **Do not implement:** a PIA execution loop, autonomous task runner, code-writing agent or repository integration through this document.
- **Preserve:** assisted autonomy, one PIA with two functional cores, project-local ownership, evidence/provenance, default-deny isolation and human decision gates.

**Final state:** documentary reference catalog only. No architecture, runtime, backlog status, budget or implementation authorization changes.
