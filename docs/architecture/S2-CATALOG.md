# PIA S2 — Catálogo interno de portfólios e projetos (issue #23)

**Status:** implementação em revisão. Depende de #20 (sessão), #21 (policy) e #22 (auditoria).  
**Limite:** catálogo interno. Nenhuma operação altera sistemas externos, e nenhum conector é criado.

## Modelo
- `Portfolio` e `Project` com owner, status, propósito e classificação de acesso (`internal`, `restricted`, `private`).
- Arquivamento lógico; não há exclusão física.
- Slug único entre registros ativos (por portfólio, no caso de projetos). Slug de registro arquivado pode ser reutilizado.
- Projeto nunca é menos restritivo que o portfólio. Portfólio arquivado não recebe projetos. Portfólio com projetos ativos não pode ser arquivado. Elevar a classificação do portfólio acima de projetos ativos é recusado.

## API
Os caminhos abaixo são os da API. Pelo navegador, o proxy do Vite acrescenta o prefixo `/api`.

| Método | Rota | Ação exigida |
|---|---|---|
| GET | `/v1/portfolios` | filtrado por `portfolio:read` |
| POST | `/v1/portfolios` | `portfolio:create` (workspace) |
| GET / PATCH | `/v1/portfolios/:id` | `portfolio:read` / `portfolio:update` |
| POST | `/v1/portfolios/:id/archive` | `portfolio:archive` |
| GET | `/v1/portfolios/:id/projects` | filtrado por `project:read` |
| POST | `/v1/portfolios/:id/projects` | `project:create` (no portfólio) |
| GET / PATCH | `/v1/projects/:id` | `project:read` / `project:update` |
| POST | `/v1/projects/:id/archive` | `project:archive` |

Erros: `400 VALIDATION_ERROR`, `404 NOT_FOUND` (inclusive para recurso fora do escopo), `409 CONFLICT`, `422 DOMAIN_RULE_VIOLATION`. A resposta traz `reason` com um código curto.

## Segurança
- Toda rota exige sessão; escritas exigem o token CSRF.
- A autorização ocorre no servidor antes de qualquer consulta ao recurso. Listas são filtradas no SQL pelos escopos autorizados.
- Quem cria um portfólio ou projeto recebe, na mesma transação, os grants correspondentes. Sem um grant `portfolio:create` no workspace, a criação é negada (`npm run grants -- bootstrap` concede esse grant ao owner local).
- Grant de portfólio com `project:read` expõe só projetos `internal`; `restricted` e `private` exigem grant próprio.
- Cada escrita gera evento de auditoria (`catalog.*` e `grant.created`) na mesma transação. Falha na auditoria desfaz a operação.
- A resposta inclui `permissions` por registro, calculadas no servidor, para a interface não inferir acesso.

## Migrations
`0004_catalog.sql` cria `portfolios` e `projects` com checks, índices únicos parciais e chave estrangeira. É aditiva e não altera tabelas existentes.

## Interface
Rota `#portfolio` com login, lista (busca, filtros, arquivados), formulário de criação e edição, detalhe com projetos e confirmação antes de arquivar. Estados de carregamento, vazio, erro com nova tentativa e sucesso.
