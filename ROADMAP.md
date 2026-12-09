# Roadmap Integrado

**Planejamento documental. Nenhuma fase desta versão foi implementada. A sequência e os gates são propostas sujeitas à validação e aprovação antes de qualquer desenvolvimento.**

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
Documento complementar: [docs/PIA-KNOWLEDGE-REUSE-ROADMAP.md](docs/PIA-KNOWLEDGE-REUSE-ROADMAP.md).

- **P0:** taxonomia, inventário de fontes/direitos, contrato KnowledgeSource/Method e fronteiras de bibliotecas.
- **P1:** fixtures sintéticas, avaliação offline de classificação, scoring, sanitização e risco de reidentificação.
- **P2:** piloto read-only em domínio e projetos autorizados, com feedback manual.
- **P3:** conectores e propostas de backlog somente após gates de segurança, preview, aprovação e rollback.

A extensão detalha a capacidade Cross-Portfolio já prevista; não cria novo núcleo, agente independente ou autorização de implementação.
