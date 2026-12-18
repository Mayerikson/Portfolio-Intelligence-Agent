# Índice da documentação

## Auditoria empresarial — direção futura
- [Kit V4.0](audits/enterprise-360/README.md) · [Prompt Mestre](audits/enterprise-360/MASTER-PROMPT.md) · [Sessões GPT/Codex](audits/enterprise-360/SESSIONS.md).
- [Mandato PIA](audits/enterprise-360/MANDATE.md) · [critérios](audits/enterprise-360/CRITERIA.md) · [automação e realocação futura](audits/enterprise-360/AUTOMATION-ROADMAP.md).
- A direção histórica abaixo é preservada para a auditoria; não presume implementação ou autorização de mudanças.

Documentação organizada por domínio. O código executável permanece em `apps/` e `packages/`; este diretório contém especificações, decisões e handoffs.

## Navegação rápida

| Área | Conteúdo |
|---|---|
| [Product](product/) | Identidade do PIA, visão, requisitos, glossário e critérios de aceite |
| [Architecture](architecture/) | Arquitetura integrada, fundação técnica e S0 |
| [Governance](governance/) | Governança, segurança, privacidade, riscos e modelo operacional |
| [Knowledge](knowledge/) | Modelo de conhecimento, aprendizado e inteligência transversal |
| [Operations](operations/) | Intake, integrações, observabilidade, avaliação e validação |
| [Portfolio](portfolio/) | PEC, oportunidades e capacidades transversais do portfólio |
| [Project](project/) | Handoff, backlog, roadmap, changelog e plano de execução |
| [Decisions](decisions/) | Architecture Decision Records (ADRs) |
| [Institutional](institutional/) | Charter, arquitetura organizacional, marcas, registro e política institucional |
| [Archive](../archive/) | Baselines históricas preservadas |

## Product
- [Agent Identity](product/AGENT-IDENTITY.md)
- [Product Vision](product/PRODUCT-VISION.md)
- [Requirements](product/REQUIREMENTS.md)
- [Glossary](product/GLOSSARY.md)
- [MVP Acceptance 0.2.0](product/MVP-ACCEPTANCE-0.2.0.md)

## Architecture
- [Integrated Architecture](architecture/ARCHITECTURE.md)
- [Technical Foundation 0.2.0](architecture/TECHNICAL-FOUNDATION-0.2.0.md)
- [S0 Software Foundation](architecture/S0-SOFTWARE-FOUNDATION.md)

## Governance
- [Governance](governance/GOVERNANCE.md)
- [Operating Model](governance/OPERATING-MODEL.md)
- [Security & Privacy](governance/SECURITY-PRIVACY.md)
- [Risk Register](governance/RISK-REGISTER.md)

## Knowledge
- [Knowledge Model](knowledge/KNOWLEDGE-MODEL.md)
- [Cross-Portfolio Intelligence](knowledge/CROSS-PORTFOLIO-INTELLIGENCE.md)
- [Opportunity & Learning Specification](knowledge/OPPORTUNITY-LEARNING-SPEC.md)
- [Knowledge Reuse Roadmap](knowledge/PIA-KNOWLEDGE-REUSE-ROADMAP.md)
- [Agent Engineering Reference Catalog](knowledge/AGENT-ENGINEERING-REFERENCE-CATALOG.md)

## Operations
- [Idea Intake Workflow](operations/IDEA-INTAKE-WORKFLOW.md)
- [Integrations](operations/INTEGRATIONS.md)
- [Observability](operations/OBSERVABILITY.md)
- [Evaluation](operations/EVALUATION.md)
- [Validation Plan](operations/VALIDATION-PLAN.md)

## Portfolio
- [Portfolio Execution Control](portfolio/PORTFOLIO-EXECUTION-CONTROL.md)
- [Portfolio Opportunity Register 2027](portfolio/PORTFOLIO-OPPORTUNITY-REGISTER-2027.md)
- [Portfolio Engineering Intelligence](portfolio/PORTFOLIO-ENGINEERING-INTELLIGENCE.md)
- [Portfolio Reference Intelligence & Engineering Standard 2027](portfolio/PORTFOLIO-REFERENCE-INTELLIGENCE-AND-ENGINEERING-STANDARD-2027.md)
- [ICS Data Intelligence Pilot 001 — PIA Oversight Handoff](portfolio/ICS-DATA-INTELLIGENCE-PILOT-OVERSIGHT.md)

## Project
- [Project Handoff](project/PROJECT-HANDOFF.md)
- [Prioritized Execution Plan](project/PRIORITIZED-EXECUTION-PLAN.md)
- [Backlog](project/BACKLOG.md)
- [Roadmap](project/ROADMAP.md)
- [Changelog](project/CHANGELOG.md)

## Repository boundaries
- `apps/api/`: API and its tests.
- `apps/web/`: web application.
- `packages/contracts/`: shared TypeScript contracts.
- `.github/`: CI, Dependabot and scheduled workflows.
- Root configuration files (`package.json`, lockfile, TypeScript, ESLint, Vite and Compose) remain at the root because the npm workspace and build tools resolve them there.
- `archive/` is historical and is not part of the active documentation tree.
