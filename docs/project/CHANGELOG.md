# Histórico de Consolidação

## 2026-12-24 — Mandato único e correção de fatos
- PIA passa a ter um só papel vigente: fiscal independente (ADR-013, aceito). Documentos da direção anterior marcados como históricos.
- **Correção sobre homologação:** "validação pendente" estava incompleto. Houve tentativa em PostgreSQL 17 em 13/12/2026, e ela falhou. Causa e limites no [roteiro](../operations/VALIDATION-S0-S2.md#resultado-registrado).
- **Correção sobre o CI de S1 e S2**, conferida nos checks do GitHub (UTC, 12/12/2026):

| PR | Integrada | Fim do CI | Resultado |
|---|---|---|---|
| #31, sessões | 00:37:55 | 00:38:15 | PASS, depois do merge |
| #32, permissões | 00:48:02 | 00:48:24 | **FAIL**, depois do merge |
| #33, trilha | 00:58:14 | 00:58:34 | **FAIL**, depois do merge |
| #35, correção dos testes | 01:21:35 | 01:21:29 | PASS, antes do merge |
| #36, catálogo | 01:37:55 | 01:38:28 | PASS, depois do merge |

A `main` ficou com o CI reprovado por cerca de 34 minutos. Desde a #35, o CI da árvore atual passa.

## 2026-12-11 — S1 e S2 na main; ADR-011 e S3 propostos
- PRs incorporados à `main`: #30 (ADR-010 proposto e threat model), #31 (principal, login local e sessões), #32 (policy deny-by-default e grants), #33 (audit trail), #35 (tipos e timeouts nos testes) e #36 (catálogo interno: API, migration 0004 e interface).
- `npm run check` local aprovado: lint, typecheck, 71 testes e builds. Os testes usam repositórios em memória; a validação com PostgreSQL real está pendente.
- ADR-011 (PR #34, proposto) registra o PIA como supervisor sob o AVC. ADR-012 (proposto) trata credenciais e dados do conector GitHub.
- Adicionados: roteiro de validação S0–S2, especificação da S3 e handoff atualizado.
- Issues #18–#23 permanecem abertas até a evidência de validação; ADR-010 aguarda aprovação do owner.
- Nenhum conector, provedor de IA ou escrita externa foi habilitado.

## 2026-12-10 — S0 Software Foundation mergeado
- PR #12 incorporado à `main` (merge commit `1aa4930804ee4f277a44395624014b4a242c8098`).
- `package-lock.json` versionado na raiz.
- CI do PR #12 aprovado: instalação, audit, lint, typecheck, 3 testes e builds.
- S0 entrega a fundação executável inicial, não o MVP operacional; smoke test local e hardening de Compose/`npm ci` seguem na issue #18.
- Criadas issues #18–#23 para estabilização S0, gate de segurança S1, autenticação/sessão, policy layer, auditoria/testes e catálogo S2.
- Criados handoff e plano priorizado para retomada do trabalho.

## v0.2.0 — Technical Foundation & MVP Blueprint
- Registra a escolha do owner por evolução completa e interface integrada: dashboard, chat e central de operações.
- Owner aprovou a baseline modular monolítica e a stack inicial em 2026-12-10; identidade, hospedagem, modelo e pilotos permanecem abertos.
- Define o primeiro vertical slice read-only e critérios de aceite para evidências, citações, isolamento, prompt injection e revogação.
- S0 Software Foundation preparado em PR #12: workspace, API health, React shell, PostgreSQL local, Compose, CI e testes.
- S0 permanece em revisão; CI aprovado (3 testes, build completo e npm audit sem vulnerabilidades). Não constitui release funcional ou autorização para dados privados, conectores ou deployment.

## v0.1.3 — Cross-Portfolio Intelligence & Knowledge Reuse (proposta documental)
- Formaliza três níveis: biblioteca transversal, bibliotecas especializadas e memória privada por portfólio/projeto.
- Define ciclo de vida de fontes e métodos, avaliação epistemológica, revisão de direitos, adequação contextual e aprovação do owner de destino.
- Acrescenta entidades e requisitos para métodos, fontes, aplicações e resultados.
- Registra ADR-007 e ADR-008.
- Não implementa funcionalidades, conectores, catálogos executáveis ou automações.

## v0.1.2 — Consolidação documental integrada
- Consolida os conteúdos válidos da baseline v0.1.0 e da evolução documental v0.1.1.
- Incorpora a arquitetura integrada aprovada: agente único com Portfolio Intelligence Core e Opportunity & Learning Intelligence.
- Mantém decisões `portfolio`, `assisted`, `independent`, `hybrid` para captura e avaliação e `sanitized` para aprendizado transversal.
- Integra requisitos, modelo de conhecimento, governança, segurança, observabilidade, avaliação, riscos, roadmap e backlog.
- Organiza o roadmap em fases 0–7, mantendo gates e dependências.
- Preserva o ZIP original e os documentos-fonte da v0.1.1 em `archive/`.
- Nenhuma funcionalidade foi implementada.

## v0.1.1 — Evolução documental
- Introduziu inbox híbrida, revisão híbrida e aprendizado sanitizado.
- Acrescentou Opportunity & Learning Intelligence, estados de oportunidade, scoring consultivo, fluxo de captura, cadência semanal, limites anti-procrastinação e validação contextual.
- A documentação original integral está preservada em `archive/v0.1.1/`.

## v0.1.0 — Baseline documental
- Estabeleceu escopo `portfolio`, autonomia `assisted` e identidade `independent`.
- Definiu a visão de memória organizacional, arquitetura conceitual em camadas, proveniência, recuperação autorizada, governança, segurança, observabilidade, avaliação, operação, riscos e roadmap inicial.
- ADR-004 sobre compartilhamento controlado foi proposta na v0.1.0; a decisão evoluiu na v0.1.1 para ADR-006 — Sanitized Learning.

## Institutional Architecture v1.0 — PIA v0.1.3 (proposta documental)
- Registra identidade Venture, modelo econômico Hybrid, mercado B2B/B2C e arquitetura de marcas Independent.
- Define relação entre Powerhouse, PIA, capacidades compartilhadas e ventures independentes.
- Adiciona Institutional Charter, Organizational Architecture, Brand Architecture, Portfolio Register e Governance Policy.
- Preserva autonomia assistida do PIA, proveniência, isolamento de dados e gates humanos.
- Não constitui pessoa jurídica, holding, transferência de IP ou implementação técnica.
