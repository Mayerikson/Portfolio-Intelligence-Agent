# Roadmap Integrado

**Estado de execução em 2026-12-10:** S0 — Software Foundation foi mergeado na `main` pelo PR #12; CI do PR aprovado. S0 não equivale ao MVP operacional. S0 hardening está registrado na issue #18. S1 é a próxima fase, condicionada ao gate de threat model/identidade da issue #19. As fases seguintes continuam planejadas e sujeitas aos respectivos gates.

## Fase 0 — Fundação documental
Consolidar visão, decisões, requisitos, arquitetura integrada, segurança, governança, observabilidade, avaliação, roadmap e backlog.
**Gate:** baseline documental revisada e aprovada. Estado documental: consolidado na v0.1.2.

## Fase 1 — Descoberta e desenho
Validar casos reais; selecionar 3–5 projetos-piloto; mapear fontes, owners, permissões e sensibilidade; validar inboxes e cadência; aprovar taxonomia, scoring, threat model, retenção, métricas e evals.
**Gate:** desenho do MVP, autorização, owners e critérios de aceitação aprovados.

## Fase 2 — Portfolio Intelligence Core, somente leitura
Validar catálogo de projetos, ingestão autorizada, proveniência, recuperação com filtros de autorização, memória de decisões, evidências, riscos, dependências e relatórios citados.
**Gate:** isolamento, recuperação, citações, abstenção e segurança aprovados em piloto.

## Fase 3 — Opportunity & Learning: captura e triagem
Validar inbox local, central de metadados/referências, relações de duplicatas, triagem explicável e revisão humana semanal.
**Gate:** captura não interrompe; nenhuma tarefa/prioridade/backlog é alterado sem aprovação; rastreabilidade validada.

## Fase 4 — Avaliação, experimentos e capacidades
Validar scoring consultivo, custo de oportunidade, hipóteses, orçamento/limites, critérios, resultados e registro de capacidades validadas.
**Gate:** avaliação reproduzível; pontuação não substitui decisão; resultados e incertezas rastreáveis.

## Fase 5 — Aprendizado transversal sanitizado
Validar Learning Pattern, abstração, sanitização, revisão de sensibilidade/reidentificação, proveniência e aplicabilidade no destino.
**Gate:** testes adversariais sem vazamento; owner do destino aprova; feedback e validade registrados.

## Fase 6 — Integrações controladas e assistência aprovada
Avaliar conectores read-only e, separadamente, propostas de backlog com preview, autorização por ação, auditoria e rollback.
**Gate:** permissões, revogação, rollback, auditoria e evals aprovados. Escrita não é habilitada automaticamente por esta fase.

## Fase 7 — Evolução, escala e otimização governada
Reavaliar cobertura, qualidade, custo, latência, capacidade, adoção e benefícios; otimizar contratos e processos; considerar novas capacidades somente com evidência, threat model atualizado e aprovação explícita.
**Gate:** benefício demonstrado sem regressões críticas; governança e segurança revalidadas.

## Fora do horizonte aprovado
Autonomia irrestrita; promoção automática; compartilhamento bruto; sincronização irrestrita; execução autônoma de código; gestão automática de produção; ações financeiras; escrita generalizada.

## Extensão proposta v0.1.3 — inteligência transversal
A capacidade transversal deve ser incorporada ao desenho das fases 1, 4 e 5, sem antecipar implementação:
- Na descoberta, inventariar fontes, direitos, domínios e classificação.
- Na avaliação, distinguir método documentado de método validado por aplicação.
- No aprendizado transversal, incluir biblioteca transversal, bibliotecas especializadas, memória privada e avaliação de aplicabilidade no destino.
**Gate adicional:** isolamento, proveniência, revisão de direitos, avaliação contextual e aprovação do owner demonstrados em desenho e testes antes de qualquer implementação futura.

## Evolução institucional — AI Venture Powerhouse v1.0 (proposta)
### Etapa I — Constituição e descoberta
Aprovar Charter, arquitetura organizacional, governança, arquitetura de marcas e ficha de venture. Inventariar projetos existentes com confirmação humana; não classificá-los automaticamente.
**Gate:** identidade institucional, responsáveis, fronteiras de dados e critérios de entrada aprovados.

### Etapa II — Portfolio intelligence
Desenhar catálogo institucional e visão consolidada com recuperação autorizada, proveniência e isolamento entre ventures.
**Gate:** autorização e isolamento demonstrados em testes.

### Etapa III — Venture lifecycle
Definir critérios para as etapas Discovery, Validation, Design, Build, Launch, Growth, Scale e Review, mantendo os estados operacionais Incubation, Development, Maintenance, Pivot, Paused, Discontinued e Exit em campo separado.
**Gate:** cada decisão tem owner, evidência, orçamento/limite e registro.

### Etapa IV — Shared capabilities
Avaliar serviços compartilhados por escopo, prioridade, custo, SLA e autorização.
**Gate:** titularidade, responsabilidades, acesso e custos formalizados.

## Extensão proposta — Knowledge Reuse Roadmap
Documento complementar: [../knowledge/PIA-KNOWLEDGE-REUSE-ROADMAP.md](../knowledge/PIA-KNOWLEDGE-REUSE-ROADMAP.md).

- **P0:** taxonomia, inventário de fontes/direitos, contrato KnowledgeSource/Method e fronteiras de bibliotecas.
- **P1:** fixtures sintéticas, avaliação offline de classificação, scoring, sanitização e risco de reidentificação.
- **P2:** piloto read-only em domínio e projetos autorizados, com feedback manual.
- **P3:** conectores e propostas de backlog somente após gates de segurança, preview, aprovação e rollback.

A extensão detalha a capacidade Cross-Portfolio já prevista; não cria novo núcleo, agente independente ou autorização de implementação.


## Extensão — Portfolio Execution Control (PEC), 2027

A especificação está em [../portfolio/PORTFOLIO-EXECUTION-CONTROL.md](../portfolio/PORTFOLIO-EXECUTION-CONTROL.md). Ela coordena a execução dos três projetos sem criar um quarto produto.

- **PEC-P0 — Manual:** registro único de compromissos, uma entrega principal por projeto, check-in diário de 5–10 minutos e revisão semanal de 20–30 minutos.
- **PEC-P1 — Assistido:** coleta read-only de issues, PRs, commits e marcos; combinar evidência GitHub com horas e resultados informados pelo owner; relatório com citações e NOT_VERIFIED.
- **PEC-P2 — Lembretes:** lembrete diário e revisão semanal somente após definição de horário/canal pelo owner; alterações de prioridades e escrita no GitHub exigem aprovação.
- **PEC-P3 — Dashboard:** somente após pelo menos quatro ciclos semanais demonstrando utilidade do processo manual/assistido.

Baseline de capacidade: 12h ICS, 7h Biblr, 3h PIA e 3h buffer/revisão por semana (25h de referência). Meta financeira do portfólio: R$ 5.000 de faturamento bruto mensal em dezembro de 2027; orçamento incremental inicial R$ 0. O ICS é a faixa prioritária de receita, Biblr a faixa protegida de produção e PIA a camada de controle.

Alertas: atraso, falta de evidência, scope creep e possível hiperfoco (>25% acima da alocação, com deslocamento de outro projeto). Alertas são prompts de decisão, não punições nem travas irreversíveis.

## Proposed extension — Portfolio Engineering Intelligence

The planning specification is [../portfolio/PORTFOLIO-ENGINEERING-INTELLIGENCE.md](../portfolio/PORTFOLIO-ENGINEERING-INTELLIGENCE.md). It describes a governed, phased engineering capability using read-only evidence first, followed by sandboxed diagnosis and draft PRs only after explicit project-owner approval. It does not authorize code execution, repository writes, autonomous repair, self-review, auto-merge, or deployment. Existing PIA phases, assisted autonomy, and project ownership remain unchanged.


## PIA v0.2.0 — Technical Foundation & MVP Blueprint (baseline aprovada)

Documentos:
- [Technical Foundation & MVP Blueprint](../architecture/TECHNICAL-FOUNDATION-0.2.0.md)
- [MVP Acceptance & Verification Plan](../product/MVP-ACCEPTANCE-0.2.0.md)
- [ADR-009 — Technical Foundation and MVP Boundary](../decisions/ADR-009-TECHNICAL-FOUNDATION-AND-MVP-BOUNDARY.md)

O owner selecionou evolução completa e interface integrada (dashboard, chat e central de operações) e aprovou a baseline modular monolítica e a stack inicial em 2026-12-10. S0 foi mergeado pelo PR #12; o lockfile está versionado e o CI do PR passou. A aprovação não antecipa autenticação, conexão privada, provedor de IA ou deployment.

Sequência de slices após aprovação:
- **S0:** workspace, CI, Docker Compose e health checks.
- **S1:** identidade, sessão e policy layer.
- **S2:** catálogo de portfólios/projetos e auditoria.
- **S3:** conector GitHub read-only com allowlist.
- **S4:** evidence store, proveniência e timeline.
- **S5:** dashboard e relatórios citados.
- **S6:** chat read-only, citações, abstenção e budgets.
- **S7:** central de operações e PEC manual.
- **S8–S10:** Opportunity & Learning, Knowledge Reuse e Engineering Intelligence, cada um com gates próprios.

**Gate vigente:** issue #18 deve fechar a reprodutibilidade do ambiente; issue #19 deve fechar threat model e decisões de identidade/autenticação. O blueprint não autoriza conexão privada, deploy público, provedor de IA ou escrita externa.


### Estado de execução — S0 Software Foundation
- Estado: **mergeado** na `main` pelo PR #12 em 2026-12-10; merge commit `1aa4930804ee4f277a44395624014b4a242c8098`.
- Entregas: npm workspaces, contratos Zod, API Fastify com health checks, shell React/Vite, PostgreSQL + Drizzle adapter, Compose local, CI, Dependabot, testes de saúde e `package-lock.json` versionado.
- Verificação: CI do PR #12 aprovado no run [48667830062](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/actions/runs/48667830062): instalação, audit, lint, typecheck, 3 testes e builds aprovados.
- Pendência de estabilização: issue #18 (Compose, `npm ci` e smoke test local). Nenhum dado privado, conector ou deployment público é autorizado.

### Próxima fase — S1 Identity & Security Foundation
1. Aprovar threat model e estratégia de autenticação (issue #19).
2. Implementar principal e sessão (issue #20).
3. Implementar policy layer deny-by-default e isolamento (issue #21).
4. Implementar audit trail e testes de segurança (issue #22).
5. Só então avançar ao catálogo interno de portfólios/projetos (issue #23).
