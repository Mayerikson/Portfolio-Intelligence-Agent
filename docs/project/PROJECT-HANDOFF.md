# PIA — Project Handoff

## Estado em 30/12/2026
- **Papel:** fiscal independente do portfólio. [Mandato](../audits/enterprise-360/MANDATE.md) e ADR-013, aceito.
- **Auditoria de referência:** concluída em 23–24/12/2026. Os relatórios são privados e não ficam aqui.
- **Software S0–S2:** preservado e congelado. 71 testes em memória PASS; homologação em PostgreSQL 17 **FAIL** ([resultado e causa](../operations/VALIDATION-S0-S2.md#resultado-registrado)).
- **Primeiro ciclo de fiscalização:** feito pelo Claude em 29/12/2026, autorizado pela FD-024 do AVP. O registro é privado. O CI do Biblr e do ICS no instante do merge ficou NÃO VERIFICADO, e os achados da auditoria de referência não foram revalidados.
- **PRs abertas que esperam o Founder:** #41, correções de banco que não estão na `main`, para usar só se o software for reaberto; #47, atualização de segurança do Fastify.
- **Próxima ação única:** segundo ciclo a partir de 12/01/2027, começando pela revalidação dos achados.

> Tudo abaixo é histórico. Onde houver "validação pendente", PIA "supervisor" ou próxima ação diferente, vale o estado acima.

## Checkpoint documental — 18/12/2026
- Preflight: main PIA `6100d0197c173f88d5abf1a23daedfaeef5ff42c`, AVP active-delivery ICS-AFFILIATE-001 ACTIVE, WIP=1; classificação IN-SCOPE (apoio de governança autorizado, sem nova entrega principal). O registro local antigo ICS-OR-001 está desatualizado frente ao YAML; preservar divergências históricas.
- O que fizemos: preparar kit [Enterprise 360](../audits/enterprise-360/README.md), mandato, prompts GPT/Codex, critérios, templates, readequação e automação planejadas; alterações exclusivamente Markdown. Escopo atual do PIA passa a ter direção futura de fiscal independente da operação, sem alteração do runtime.
- Onde estamos: auditoria de referência NÃO EXECUTADA; preservar S0–S2, validação PostgreSQL/ADR/S3 pendentes, nenhuma realocação, código/CI/agendamento/estado central alterado. Verificação documental local de links internos do kit PASS; nenhum teste de runtime foi executado. SHA final e PR devem ser verificados no GitHub.
- **Próxima ação única:** quando o Founder terminar a entrega em andamento e autorizar a auditoria, executar etapa 0 somente leitura do [guia](../audits/enterprise-360/SESSIONS.md), fixando baseline comum. Não seguir a retomada histórica abaixo para desenvolver S3 sem reconciliação e autorização.
- Retomada copiável: "Leia o kit Enterprise 360 e este checkpoint. Confirme autorização, WIP e SHA dos alvos; execute somente etapa 0 — leitura. Registre próximos passos e pare."

## Snapshot histórico preservado (11/12/2026)

**Snapshot:** 2026-12-11  
**Repository:** [Mayerikson/Portfolio-Intelligence-Agent](https://github.com/Mayerikson/Portfolio-Intelligence-Agent)  
**Default branch:** `main`

## 1. Executive status
S0, S1 e S2 estão na `main`. Isto é uma fundação de software com identidade local, autorização, auditoria e catálogo interno. **Não é um MVP operacional nem um release de produção.**

| Slice | Entrega | PRs |
|---|---|---|
| S0 | Workspace, API Fastify com health checks, shell React, PostgreSQL local, Compose, CI | #12 |
| S1 | ADR-010 e threat model (proposto); principal, login local e sessões; policy deny-by-default com grants; audit trail e regressão de segurança | #30, #31, #32, #33 |
| S2 | Catálogo interno de portfólios e projetos: API `/v1`, migration `0004`, interface em `#portfolio` | #36 |
| Correção | Tipos e timeouts nos testes | #35 |

Verificação mais recente: `npm run check` aprovado localmente em 2026-12-11 (lint, typecheck, 71 testes, builds). Os testes automáticos usam repositórios em memória; **a validação com PostgreSQL real ainda não foi feita**.

## 2. Approved product direction — preserve
- Scope `portfolio`; evolution `full` em slices; interface integrada (dashboard, chat e central de operações).
- Identity `independent` (do agente); autonomy `assisted`; idea intake e review `hybrid`; aprendizado transversal `sanitized`.
- Um PIA com dois núcleos coordenados: Portfolio Intelligence Core e Opportunity & Learning Intelligence.
- Papel institucional: o PIA é **supervisor** que reporta ao AVC (ADR-011, proposto). O AVC é independente; o PIA não coordena o Biblr nem o ICS.
- Aprovação humana para decisões e ações com impacto. Contato externo só com aprovação humana. Logs de sistema entram como eventos estruturados e sanitizados, não como arquivos brutos.
- PEC começa manual; não inferir esforço a partir de commits.

## 3. O que existe
- Login local de um owner, sessões no servidor, cookie `HttpOnly`, CSRF e allowlist de origens.
- Policy central deny-by-default, grants por workspace, portfólio e projeto, revogação imediata.
- Audit trail append-only no banco, correlação por requisição e redação de segredos.
- Catálogo interno com owner, propósito, status, classificação, arquivamento lógico e permissões calculadas no servidor.
- Ferramentas: `npm run grants`, `npm run audit:events`, `npm run auth:hash-password`, `npm run db:migrate`.

## 4. O que não existe
Conectores externos, GitHub, evidence store, ingestão, provedor de IA, chat funcional, PEC persistente, Opportunity & Learning, multiusuário, gestão de grants pela interface, deployment público e qualquer escrita externa.

## 5. Gates e pendências
1. **Validação com PostgreSQL real:** seguir `docs/operations/VALIDATION-S0-S2.md`. Fecha #18, #20, #21, #22 e #23 com evidência.
2. **ADR-010:** aprovação do owner e resposta às quatro questões (Opção A, owner único, prazos de sessão, OIDC futuro). Fecha #19.
3. **ADR-011:** registra o PIA como supervisor sob o AVC; passa a Aceito com o merge.
4. **ADR-012 e S3:** credenciais e dados do conector GitHub. Nada é conectado antes da aprovação.
5. **Powerhouse:** atualizar `agent-registry/PIA-SUPERVISOR.md` no repositório `ai-venture-powerhouse` para refletir o papel do ADR-011.

## 6. Manutenção
- Dependabot: #13 e #14 aptos após CI; #15 compatível com o workflow semanal; #16 (`@types/node` 26) e #17 (TypeScript 7) devem ser fechados com `@dependabot ignore this major version`, porque o projeto roda em Node 22 e o `typescript-eslint` 8.75.0 só aceita TypeScript até a versão 6.0.
- Issue #7 é o item semanal gerado pelo workflow; não prova análise automática.

## 7. Fluxo local (Windows CMD)
```cmd
copy .env.example .env
npm ci
docker compose up -d db
npm run db:migrate
npm run grants -- bootstrap
npm run dev:api
```
Em outro terminal: `npm run dev:web`; abrir `http://localhost:5173/#portfolio`. Antes, gerar o hash com `npm run auth:hash-password` e gravá-lo em `PIA_LOCAL_OWNER_PASSWORD_HASH` no `.env`. Nunca commitar o `.env` nem expor o ambiente à internet.

## 8. Resume instruction
Ao retomar, inspecione a `main`, as issues abertas e os PRs do Dependabot. Conclua primeiro a validação com PostgreSQL e o gate do ADR-010. Só então planeje a S3. Preserve a direção de produto e os limites de segurança acima.
