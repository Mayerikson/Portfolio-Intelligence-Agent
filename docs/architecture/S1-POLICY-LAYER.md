# PIA S1 — Policy layer deny-by-default (issue #21)

**Status:** implementação em revisão. Depende da autenticação da #20.  
**Limite:** a policy decide acesso; não cria catálogo, endpoints de negócio nem auditoria (#22, #23).

## Modelo
- **Escopos de grant:** `workspace`, `portfolio`, `project`.
- **Ações:** `portfolio:create|read|update|archive`, `project:create|read|update|archive`.
- **Recurso exigido por ação:** `portfolio:create` no workspace; `portfolio:read|update|archive` e `project:create` no portfólio; `project:read|update|archive` no projeto.
- **Herança (única):** grant de portfólio com `project:read` libera leitura de projetos `internal` desse portfólio. Projetos `restricted` e `private` exigem grant próprio. Nenhuma outra ação é herdada.

## Regras de decisão
1. Sem principal ativo: nega.
2. Ação ou recurso inválido, ambíguo ou incompatível: nega (`invalid_request`).
3. Falha do store de grants: nega (`policy_error`).
4. Sem grant correspondente: nega (`no_grant`).
5. Grants revogados são ignorados; a consulta é feita a cada decisão, sem cache, então a revogação vale para o próximo acesso.

## Integração com a API
- `app.authorize(action, resolveResource)` é um preHandler usado depois de `app.authenticate`.
- Negado, inexistente ou fora do escopo retorna sempre `404 NOT_FOUND`, sem revelar se o recurso existe.
- `app.policy.scopesFor(principal, action)` devolve os IDs autorizados para aplicar o filtro no SQL antes de consultar dados (uso previsto na #23).
- `onDecision` recebe um evento sem segredos (principal, ação, tipo e ID do recurso, efeito, motivo). A #22 vai ligar a auditoria a esse ponto.

## Operação local (sem endpoints de administração)
Grants são geridos por CLI, com acesso ao banco local:

```cmd
npm run db:migrate
npm run grants -- bootstrap
npm run grants -- list <principalId>
npm run grants -- grant <principalId> portfolio:<uuid> portfolio:read,project:read
npm run grants -- revoke <grantId>
```

`bootstrap` concede ao owner local apenas `portfolio:create` no workspace. Na #23, quem cria um portfólio deve receber os grants desse portfólio na mesma transação.
