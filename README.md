# Portfolio Intelligence Agent (PIA)

> **Direção aprovada para preparação documental (18/12/2026):** PIA será exclusivamente auditor/fiscal da operação, recomenda e revalida; AVP decide e coordena. Consulte [Kit de auditoria empresarial 360°](docs/audits/enterprise-360/README.md), [mandato](docs/audits/enterprise-360/MANDATE.md) e [guia de execução](docs/audits/enterprise-360/SESSIONS.md). A auditoria de referência ainda não ocorreu, nenhum componente foi removido/transferido, S0–S2 continuam sendo a baseline técnica e PIA permanece congelado para novas funcionalidades até decisão do Founder. As descrições seguintes registram o estado e a direção histórica a reconciliar. O [handoff](docs/project/PROJECT-HANDOFF.md) informa a retomada; não execute instalação ou migração para uma auditoria de leitura.

> Índice completo da documentação: [docs/README.md](docs/README.md).

**PIA v0.2.0 — S0, S1 e S2 incorporados à `main`**

## Estado atual
O PIA ainda não é um MVP operacional. S0 inclui a API Fastify, a interface React, o ambiente PostgreSQL local e o CI. S1 acrescenta autenticação local, sessões, autorização por permissões explícitas e auditoria. S2 inclui o catálogo interno de portfólios e projetos.

O [CI da `main` no commit `60f3a36`](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/actions/runs/48971390651) aprovou **71 testes** com repositórios em memória. A [validação de S0–S2 com PostgreSQL real](docs/operations/VALIDATION-S0-S2.md) continua pendente. O ADR-010 aguarda aprovação do owner.

Consulte o [handoff](docs/project/PROJECT-HANDOFF.md) e o [histórico de alterações](docs/project/CHANGELOG.md). O workflow semanal cria uma issue de revisão e não envia e-mail.

Consulte [Technical Foundation & MVP Blueprint](docs/architecture/TECHNICAL-FOUNDATION-0.2.0.md), [S0 Software Foundation](docs/architecture/S0-SOFTWARE-FOUNDATION.md), [MVP Acceptance Plan](docs/product/MVP-ACCEPTANCE-0.2.0.md) e [ADR-009](docs/decisions/ADR-009-TECHNICAL-FOUNDATION-AND-MVP-BOUNDARY.md).

## Identidade e decisões vigentes
- Escopo: `portfolio`.
- Autonomia: `assisted`.
- Identidade: `independent`.
- Captura de ideias: `hybrid` — inbox local por projeto e central PIA baseada em metadados e referências.
- Avaliação: `hybrid` — triagem assistida/automática contínua e decisão humana em cadência semanal.
- Aprendizado transversal: `sanitized` — padrões abstratos sanitizados, com proveniência e validação contextual.
- Arquitetura integrada: um agente PIA com dois núcleos funcionais coordenados, sob governança comum e supervisão humana.

## Princípio central
Transformar evidências autorizadas e dispersas em memória organizacional rastreável e inteligência de portfólio, sem dissolver as fronteiras de acesso ou a autonomia dos projetos. O PIA organiza, analisa, prepara e recomenda; não toma para si a decisão do owner.

## Núcleos integrados
1. **Portfolio Intelligence Core:** visão transversal do portfólio, projetos, decisões, evidências, riscos, dependências, capacidade, memória organizacional e contexto decisório.
2. **Opportunity & Learning Intelligence:** captura híbrida de ideias, triagem, avaliação consultiva, scoring explicável, experimentos, resultados, capacidades validadas e padrões de aprendizado sanitizados.

Os núcleos compartilham contratos conceituais, proveniência, governança, autorização, observabilidade e avaliação. Não são agentes autônomos independentes nem implicam runtime multiagente.

## Documentos
- Produto: [Visão](docs/product/PRODUCT-VISION.md), [Requisitos](docs/product/REQUIREMENTS.md), [Glossário](docs/product/GLOSSARY.md).
- Arquitetura e conhecimento: [Arquitetura integrada](docs/architecture/ARCHITECTURE.md), [Modelo de conhecimento](docs/knowledge/KNOWLEDGE-MODEL.md), [Integrações](docs/operations/INTEGRATIONS.md), [Cross-Portfolio Intelligence](docs/knowledge/CROSS-PORTFOLIO-INTELLIGENCE.md), [Knowledge Reuse Roadmap](docs/knowledge/PIA-KNOWLEDGE-REUSE-ROADMAP.md).
- Operação e controle: [Governança](docs/governance/GOVERNANCE.md), [Identidade](docs/product/AGENT-IDENTITY.md), [Modelo operacional](docs/governance/OPERATING-MODEL.md), [Segurança e privacidade](docs/governance/SECURITY-PRIVACY.md).
- Qualidade: [Observabilidade](docs/operations/OBSERVABILITY.md), [Avaliação](docs/operations/EVALUATION.md), [Validação pré-implementação](docs/operations/VALIDATION-PLAN.md), [Registro de riscos](docs/governance/RISK-REGISTER.md).
- Opportunity & Learning: [Especificação](docs/knowledge/OPPORTUNITY-LEARNING-SPEC.md), [Fluxo de captura](docs/operations/IDEA-INTAKE-WORKFLOW.md).
- Planejamento: [Roadmap](docs/project/ROADMAP.md), [Backlog](docs/project/BACKLOG.md), [Histórico](docs/project/CHANGELOG.md), [Plano de execução priorizado](docs/project/PRIORITIZED-EXECUTION-PLAN.md), [Handoff de projeto](docs/project/PROJECT-HANDOFF.md).
- Decisões: [ADRs](docs/decisions/README.md).

## Limites e não objetivos
**S3 não está autorizado.** O conector GitHub permanece em especificação. Não construir conectores privados, sincronização bidirecional, agentes executores, execução de código, escrita em backlogs, publicação, deploy público, ações financeiras/operacionais, compartilhamento bruto ou autonomia irrestrita. Ações futuras de impacto exigem autorização explícita, contextual e por ação.

## Preservação documental
Os documentos originais da v0.1.1 estão preservados em `archive/v0.1.1/` e no ZIP original arquivado. A baseline v0.1.0 está representada no histórico de decisões e na consolidação dos seus conteúdos válidos. Nenhum conteúdo válido foi intencionalmente removido; divergências foram reconciliadas no texto vigente e registradas no changelog/ADRs.

## Evolução documental v0.1.3 — Cross-Portfolio Intelligence
A proposta v0.1.3 especifica reutilização de conhecimento entre portfólios por três níveis: biblioteca transversal, bibliotecas especializadas e memória privada. A reutilização é contextual, mantém proveniência e direitos, exige revisão de segurança e aprovação do owner do destino. Consulte [Cross-Portfolio Intelligence & Knowledge Reuse](docs/knowledge/CROSS-PORTFOLIO-INTELLIGENCE.md) e os [ADRs](docs/decisions/README.md).

**Estado:** somente documentação; a v0.1.2 permanece como baseline integrada anterior. Nenhuma funcionalidade foi implementada.

## AI Venture Powerhouse — Institutional Evolution v1.0
A AI Venture Powerhouse é a organização central de criação e desenvolvimento de ventures independentes. Decisões institucionais: identidade `venture`; modelo econômico `hybrid`; mercado `both` (B2B e B2C); arquitetura de marcas `independent`. O PIA é especificado como inteligência institucional e assessor estratégico, mantendo autonomia assistida, proveniência, isolamento entre ventures e decisão humana.

Documentos: [Institutional Charter](docs/institutional/INSTITUTIONAL-CHARTER.md), [Organizational Architecture](docs/institutional/ORGANIZATIONAL-ARCHITECTURE.md), [Brand Architecture](docs/institutional/BRAND-ARCHITECTURE.md), [Portfolio Register](docs/institutional/PORTFOLIO-REGISTER.md) e [Governance Policy](docs/institutional/GOVERNANCE-POLICY.md).

**Limite:** evolução documental; não constitui pessoa jurídica, holding, contrato societário, transferência de IP ou autorização de implementação.

## Evolução complementar — Knowledge Reuse
A proposta [PIA Knowledge Reuse Roadmap](docs/knowledge/PIA-KNOWLEDGE-REUSE-ROADMAP.md) detalha taxonomia, proveniência, direitos, três níveis de biblioteca, scoring explicável, Bounded Efficiency, Explainability & Observability e gates de adoção. É documentação de planejamento; não autoriza implementação.

## Portfolio Execution Control (PEC)
O PIA coordena a capacidade de controle de execução do portfólio: compromissos, alocação de capacidade, check-ins, detecção de desvios, relatórios diários/semanais e registro de decisões. Consulte [Portfolio Execution Control — Operating Contract 2027](docs/portfolio/PORTFOLIO-EXECUTION-CONTROL.md). O documento define inicialmente um processo manual, evoluindo para relatórios assistidos read-only; não declara automação ou monitoramento contínuo já implementados.

## Registro de oportunidades 2027
Consulte [Portfolio Opportunity Register 2027](docs/portfolio/PORTFOLIO-OPPORTUNITY-REGISTER-2027.md) para as hipóteses transversais de IA, governança, DVR/visão computacional, agentic commerce, geração de imagens, DuckDB/Parquet e manutenção preditiva. O registro preserva ideias para triagem; não altera prioridades, orçamento ou autorização dos projetos.


## PIA v0.2.0 — Technical Foundation & MVP Blueprint
A baseline técnica aprovada recomenda um modular monolith com dashboard executivo, chat read-only e central de operações. Com S0–S2 integrados, o primeiro vertical slice funcional permanece o Portfolio Intelligence Core. A aprovação do modelo de identidade, hospedagem de produção, provedor de IA e repositórios-piloto continuam em aberto. Nenhuma conexão privada ou escrita externa é autorizada pela integração de S0–S2.


## Desenvolvimento local
Consulte [S0 Software Foundation](docs/architecture/S0-SOFTWARE-FOUNDATION.md), [Handoff](docs/project/PROJECT-HANDOFF.md) e [Plano priorizado](docs/project/PRIORITIZED-EXECUTION-PLAN.md) para estado real, setup, pendências e sequência de execução. A fundação ainda não deve ser exposta à internet nem utilizada com dados privados.
