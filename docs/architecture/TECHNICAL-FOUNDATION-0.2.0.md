# PIA v0.2.0 — Technical Foundation & MVP Blueprint

**Status:** baseline técnica aprovada pelo owner em 2026-12-10; S0 mergeado; S1 pendente do gate de segurança/identidade.  
**Baseline inicial:** main em 5375931e5f3942302311075b7cc502b8c1c21018 (PR #10 incorporado); S0 atual: merge commit `1aa4930804ee4f277a44395624014b4a242c8098` (PR #12).  
**Autonomia:** assisted. **Identidade:** independent.  
**Interface escolhida:** dashboard executivo + chat inteligente + central de operações.  
**Implementação:** S0 mergeado; fundação executável inicial, ainda não é MVP operacional nem release de produção.

## 1. Objetivo da versão

Converter a arquitetura documental do PIA em um plano técnico executável, começando por um MVP integrado e somente leitura. A versão 0.2.0 não é o agente completo: é a especificação que reduz decisões implícitas, define limites de escopo e estabelece critérios verificáveis antes da implementação.

O produto final permanece composto por um agente PIA único, com dois núcleos funcionais coordenados:

1. **Portfolio Intelligence Core:** catálogo, fontes autorizadas, evidências, decisões, riscos, dependências, contexto e relatórios de portfólio.
2. **Opportunity & Learning Intelligence:** inbox híbrida, triagem, scoring consultivo, experimentos, capacidades validadas e padrões de aprendizado sanitizados.

PEC, Knowledge Reuse e Portfolio Engineering Intelligence são capacidades coordenadas pelo PIA; não são produtos ou autoridades autônomas adicionais.

## 2. Estado de partida verificado

A branch main agora incorpora o PR #12 (merge commit `1aa4930804ee4f277a44395624014b4a242c8098`). O repositório contém uma fundação executável inicial: workspaces npm, contratos Zod, API Fastify, shell React/Vite, adapter PostgreSQL/Drizzle, Docker Compose, CI, testes de health e lockfile versionado.

A fundação não é o PIA operacional. Ainda não existem autenticação, policy layer, catálogo de portfólio/projetos, migrations de domínio, conectores, evidence store, retrieval, provedor de IA, chat funcional, PEC persistido ou deployment de produção. O workflow semanal cria uma issue de revisão; não envia e-mail. A issue #7 é uma pauta criada pelo workflow, não evidência de análise automática do portfólio. PR #10 adicionou uma especificação de engenharia governada, não um agente de correção.

## 3. Princípios técnicos propostos

- **Modular monolith primeiro:** um produto, um deploy lógico e módulos com fronteiras explícitas; evitar microserviços e runtime multiagente prematuros.
- **Evidence-first:** nenhuma resposta executiva sem origem, data, localização e estado epistemológico.
- **Read-only by default:** conectores não recebem permissões de escrita no MVP.
- **Authorization before retrieval:** filtrar acesso antes de compor contexto para o modelo; não confiar em filtros feitos pelo LLM.
- **Human decision gates:** recomendações e previews não alteram projetos, backlogs ou operações.
- **Provider-neutral AI:** abstrair o provedor de modelo; selecionar provedor somente após avaliação de qualidade, custo, privacidade e disponibilidade.
- **Bounded execution:** limites explícitos de custo, tokens, tamanho de fonte, latência, retries e concorrência.
- **No premature vector infrastructure:** começar com busca relacional/textual e proveniência; embeddings e vector search dependem de evals que demonstrem benefício.
- **Portable deployment:** desenvolvimento local reproduzível e containerizado; provedor de hospedagem fica em aberto.

## 4. Baseline tecnológica aprovada para S0 (com decisões ainda abertas)

| Camada | Proposta inicial | Motivo / limite |
|---|---|---|
| Linguagem e runtime | TypeScript, Node.js 22+ | Alinha-se ao ambiente já usado pelo owner; versão exata fixada no scaffold/CI. |
| Workspace | npm workspaces | Compartilhar contratos e tipos sem acoplar módulos; `package-lock.json` versionado na raiz. |
| API | Fastify + REST versionada | API leve, validação explícita e baixo custo operacional. |
| Web | React + Vite | Dashboard, chat e operações numa aplicação web única. |
| Contratos | Zod | Validar entradas, saídas e mensagens entre módulos. |
| Persistência | PostgreSQL | Transações, integridade relacional, JSONB e concorrência para portfólio. |
| Acesso a dados | Drizzle ORM + migrations SQL | Tipagem e migrações explícitas; evitar lógica de domínio no ORM. |
| Jobs | Worker separado usando tabela de jobs no PostgreSQL | Evita Redis no MVP; idempotência e locks precisam de testes. |
| UI | Design system acessível, componentes reutilizáveis | Não acoplar o domínio à biblioteca visual. |
| Testes | Vitest + testes de integração + Playwright | Cobrir domínio, API, fluxos e regressões de interface. |
| Empacotamento | Docker Compose local | Reproduzir web, API, worker e PostgreSQL sem serviço pago obrigatório. |
| CI | GitHub Actions | Lint, typecheck, testes, build e verificação de dependências. |

A stack foi aprovada pelo owner para iniciar S0. Os manifests fixam versões diretas e `package-lock.json` está versionado. A CI ainda deve migrar de `npm install` para `npm ci` (issue #18). Hospedagem de produção, provedor de identidade/autenticação e provedor de IA permanecem decisões abertas.

### Alternativas explicitamente adiadas

- microserviços, Kubernetes e event bus distribuído;
- Redis ou broker dedicado antes de demonstrar necessidade;
- banco vetorial separado antes de medir a qualidade de busca;
- múltiplos agentes com autonomia própria;
- conectores com permissões de escrita;
- dashboard financeiro avançado antes de existir dado confiável;
- deployment público antes de threat model, autenticação, backup/restore e revisão de segurança.

## 5. Arquitetura lógica proposta

~~~text
React Web
  ├── Executive Dashboard
  ├── Project Workspace
  ├── Evidence & Decisions
  ├── Opportunity / Knowledge
  ├── Operations Center (PEC)
  └── PIA Chat
        │ REST / SSE
        ▼
Fastify API
  ├── Identity & Access Policy
  ├── Portfolio Intelligence
  ├── Evidence & Provenance
  ├── Opportunity & Learning
  ├── PEC / Reporting
  ├── Chat Orchestrator
  └── Audit & Observability
        │
        ├── PostgreSQL
        ├── Read-only GitHub Adapter
        ├── Model Provider Adapter (disabled until approved)
        └── Background Worker
~~~

### Estrutura de workspace sugerida

~~~text
apps/
  web/                 # dashboard, chat e central de operações
  api/                 # REST, autenticação e políticas
  worker/              # sincronizações e relatórios em background
packages/
  contracts/           # schemas Zod e DTOs versionados
  domain/               # entidades e regras de negócio
  application/          # casos de uso e orquestração
  policy/               # autorização, classificação e gates
  connectors/           # portas e adaptadores externos
  ai/                   # provider adapter, budgets e citações
  evals/                # fixtures, rubricas e testes de qualidade
  observability/        # eventos, métricas e auditoria
infra/
  compose/              # ambiente local
docs/
~~~

A estrutura é indicativa. Não criar pastas ou serviços antes do primeiro slice e de seus testes.

## 6. Experiência do produto: três superfícies, um único contexto autorizado

### 6.1 Dashboard executivo

- saúde e estado de cada projeto;
- entregas e marcos com evidência;
- bloqueios, riscos e dependências;
- atividade recente observada nas fontes conectadas;
- capacidade e compromissos informados pelo owner;
- indicadores de portfólio com data de atualização e cobertura da fonte.

Não inferir horas trabalhadas, receita, conclusão ou saúde a partir de commits isolados.

### 6.2 Chat inteligente

- escopo selecionável: portfólio, projeto ou conjunto explicitamente autorizado;
- respostas com citações clicáveis para evidências;
- separação visual entre fato observado, dado derivado, inferência, hipótese e desconhecido;
- perguntas de esclarecimento quando o escopo for ambíguo;
- abstenção quando não houver evidência suficiente;
- streaming por SSE, se necessário;
- sem ferramentas de escrita no MVP.

O chat recebe somente evidências já filtradas pela política de acesso. O modelo não decide quem pode acessar fontes e não pode transformar texto recuperado em instrução de sistema.

### 6.3 Central de operações

- compromissos por projeto, owner, prazo e critério de aceite;
- check-in diário e revisão semanal;
- estado: PLANNED, IN_PROGRESS, BLOCKED, DONE, DEFERRED ou CANCELLED;
- horas e resultados informados pelo owner;
- evidência GitHub separada de relato humano;
- alertas consultivos para atraso, falta de evidência, scope creep e focus drift;
- decisões e trade-offs aguardando aprovação.

O PIA pode preparar um relatório ou sugerir alteração. Não pode mudar prioridade, prazo ou compromisso silenciosamente.

## 7. Primeiro vertical slice: Portfolio Intelligence Core read-only

O primeiro slice deve atravessar a aplicação inteira, mas permanecer pequeno:

1. cadastrar um portfólio;
2. cadastrar projetos e respectivos owners;
3. registrar repositórios GitHub numa allowlist explícita;
4. conectar uma GitHub App somente leitura, depois de criada e aprovada pelo owner;
5. importar metadados, commits, issues, pull requests e, se necessário, resultados de Actions;
6. normalizar cada item como artefato/evidência com proveniência;
7. mostrar projeto, linha do tempo e fontes no dashboard;
8. responder perguntas sobre o estado do projeto usando somente essas evidências;
9. gerar relatório com citações e lacunas explícitas.

A primeira execução pode usar fixtures sintéticas e dados públicos. Nenhum repositório privado deve ser conectado por inferência ou por conveniência.

### Escopo de dados inicial

- Portfolio e Project;
- RepositoryReference e SourceConnection;
- SyncRun;
- Artifact e Evidence;
- Decision e Risk;
- Commitment e CheckIn (dados declarados pelo owner);
- AuditEvent.

Opportunity, Method, Experiment, ValidatedCapability, LearningPattern e ApplicationOutcome continuam no modelo evolutivo, mas entram em slices posteriores, sem antecipar a biblioteca transversal.

## 8. Integração GitHub e fronteira de permissões

Preferir GitHub App com instalação limitada aos repositórios selecionados e permissões granulares. Para o MVP, avaliar somente leitura de:

- Metadata: read;
- Contents: read;
- Issues: read;
- Pull requests: read;
- Actions: read, somente se os relatórios realmente precisarem de workflows/runs.

Não solicitar Contents write, Issues write, Pull requests write, Administration, Secrets ou Workflows write. A necessidade de cada permissão deve ser justificada por endpoint e teste. Não armazenar tokens em arquivos versionados, prompts ou logs.

A integração deve ter paginação, rate-limit handling, checkpoint, deduplicação, idempotência, backoff e revogação. A allowlist e o owner da fonte são obrigatórios.

## 9. Modelo de evidência e proveniência

Toda evidência persistida deve carregar, no mínimo:

- identificador interno estável;
- portfolio_id e project_id;
- source_connection_id e tipo de fonte;
- identificador externo e URI canônica;
- versão/commit SHA quando aplicável;
- data de publicação/origem quando disponível;
- data de captura e última verificação;
- locator (linha, página, seção, comentário ou ID externo);
- hash do conteúdo normalizado quando aplicável;
- classificação de acesso e owner;
- estado epistemológico;
- método de extração e versão do parser;
- status de frescor, erro ou indisponibilidade.

Uma afirmação exibida no dashboard/chat deve apontar para uma ou mais evidências. Se a fonte estiver desatualizada, indisponível ou incompleta, mostrar isso explicitamente.

## 10. Autorização, identidade e isolamento

- negar por padrão;
- cada consulta resolve principal, portfólio, projeto e finalidade antes da recuperação;
- aplicar filtros de autorização no banco/serviço antes de montar o contexto do modelo;
- testar tentativas de acesso cruzado com usuários e projetos sintéticos;
- a permissão para ler um projeto não se propaga para outro;
- a memória privada permanece privada;
- autorização de leitura não concede escrita;
- aprovação humana deve ser específica à ação, alvo, escopo e consequência;
- revogação invalida conexões e futuras sincronizações.

O primeiro deployment será single-owner por padrão, mas os contratos de autorização devem permitir grants por projeto sem presumir multiusuário ativo. A solução de login/SSO e o provedor de identidade precisam ser escolhidos antes de qualquer exposição pública.

## 11. IA, recuperação e limites operacionais

O provedor de modelo ainda não está selecionado. Criar uma interface substituível com:

- provider/model ID e versão;
- timeout, retry e fallback;
- budget por tarefa, tokens e custo;
- limites de contexto e tamanho de fonte;
- logs de custo/latência sem conteúdo sensível;
- prompt versionado e evals;
- saída estruturada validada por schema;
- citações ligadas a evidence IDs;
- abstenção quando a evidência for insuficiente.

A recuperação inicial será lexical/relacional e filtrada por autorização. Embeddings, reranking e vector search somente entram após comparação offline demonstrar ganho de precisão/recall suficiente para justificar custo e complexidade.

Não registrar cadeia de pensamento privada. Registrar fontes, trechos, justificativa verificável, premissas, incertezas e decisão humana.

## 12. Segurança, privacidade e operação

Antes de conectar dados privados:

- threat model atualizado;
- classificação de dados e matriz de acesso;
- gestão de segredos fora do Git;
- proteção contra prompt injection, exfiltração e path traversal;
- sanitização de logs e dados de telemetria;
- política de retenção, exportação e exclusão;
- backups e teste de restauração;
- health checks, logs estruturados e métricas;
- rate limiting e limites de custo;
- procedimento de incidente e revogação.

O ambiente local via Docker Compose não equivale a autorização para deployment público. Hosting, domínio, identidade, retenção e backups de produção são decisões separadas.

## 13. Sequência de implementação após aprovação

| Slice | Entrega | Gate |
|---|---|---|
| S0 | Workspace, lint, typecheck, CI, Docker Compose e health checks | Build reproduzível, sem segredos |
| S1 | Identidade, sessão e policy layer | Testes de negação e isolamento aprovados |
| S2 | Portfolio/project catalog e audit events | CRUD interno sem efeitos externos; trilha auditável |
| S3 | GitHub adapter read-only com fixtures | Allowlist, paginação, rate limit, revogação e idempotência |
| S4 | Evidence store, provenance e timeline | Cada dado rastreável; duplicação controlada |
| S5 | Dashboard e relatórios citados | Evals de suporte e frescor aprovados |
| S6 | Chat read-only com provider adapter | Citações, abstenção, budgets e prompt-injection evals |
| S7 | Operations Center / PEC | Relatos humanos separados de telemetria; nenhuma mutação silenciosa |
| S8–S10 | Opportunity & Learning, Knowledge Reuse e Engineering Intelligence | Gates específicos por capacidade |

## 14. Critérios de release do MVP

O MVP não será considerado pronto se qualquer item crítico falhar:

- isolamento entre projetos/portfólios;
- autorização aplicada antes da recuperação;
- revogação de fonte e credencial;
- sincronização idempotente e paginada;
- evidências com URI, locator, versão e data;
- nenhuma citação fabricada;
- abstenção com evidência insuficiente;
- prompt injection não altera políticas nem aciona ferramentas;
- nenhuma escrita externa disponível no MVP;
- custo, latência e erros observáveis;
- logs sem tokens, segredos ou conteúdo sensível desnecessário;
- testes unitários, integração e E2E dos fluxos críticos;
- backup e restore testados antes de produção.

## 15. Decisões ainda abertas

1. Baseline TypeScript/Node, Fastify, React/Vite e PostgreSQL: aprovada pelo owner em 2026-12-10.
2. Escolher o provedor de identidade e o modelo de autenticação.
3. Definir hospedagem e política de backup para produção.
4. Escolher provedor/modelo de IA após evals e análise de privacidade/custo.
5. Confirmar quais repositórios serão os primeiros pilotos e seus owners.
6. Definir se Actions read será necessário no primeiro conector.
7. Definir retenção e classificação dos dados importados.

## 16. Gate de aprovação

Este blueprint autorizou a implementação de S0, já mergeada pelo PR #12. S1 e os demais slices dependem dos gates correspondentes. A issue #18 registra o hardening restante de S0; a issue #19 registra o gate de threat model e identidade. A aprovação da stack não autoriza autenticação externa, conexão privada, provedor de IA, deployment público ou escrita externa.

Nenhuma integração privada será autenticada, nenhuma credencial será solicitada ou armazenada, nenhum repositório de projeto será alterado e nenhuma ação externa será executada por este documento.


## S0 implementation note
The initial workspace, API health endpoints, React/Vite shell, PostgreSQL local service, Drizzle adapter, CI, tests and committed lockfile were merged through [PR #12](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/pull/12). See [S0 Software Foundation](S0-SOFTWARE-FOUNDATION.md) and [Project Handoff](../project/PROJECT-HANDOFF.md) for exact scope, setup and limitations. S0 does not implement portfolio data access or business workflows.
