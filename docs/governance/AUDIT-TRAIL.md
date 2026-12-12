# Audit trail e regressão de segurança (issue #22)

**Status:** implementação em revisão. Depende da autenticação (#20) e da policy layer (#21).  
Este documento é uma baseline técnica; não é auditoria, certificação ou garantia de segurança.

## Evento de auditoria
Campos: `id`, `occurredAt` (UTC), `correlationId`, `actorId` (ou nulo), `action`, `result`, `reason`, `target` (tipo e ID), `scope` (tipo e ID) e `metadata`.

| Ação | Quando | Resultado |
|---|---|---|
| `auth.login` | login bem-sucedido ou falho | `success` / `failure` |
| `auth.logout` | logout | `success` |
| `auth.session_rejected` | sessão ausente, inválida, expirada ou CSRF inválido | `deny` |
| `authz.decision` | toda decisão da policy | `allow` / `deny` |
| `grant.created` / `grant.revoked` | CLI de grants | `success` |
| `audit.purged` | limpeza por retenção | `success` |

## Correlação
Cada requisição recebe um UUID gerado pelo servidor, devolvido no header `x-correlation-id`. Headers enviados pelo cliente são ignorados. Todos os eventos da mesma requisição compartilham o ID.

## O que nunca é registrado
Senhas, hashes, tokens e cookies de sessão, token CSRF, corpo das requisições, usuário digitado em login falho e IP em claro. O IP vira um identificador curto derivado por hash (`source`), útil para correlacionar tentativas sem guardar o endereço. A `metadata` aceita só uma lista fechada de chaves; valores com aparência de segredo são descartados e textos são truncados em 120 caracteres.

## Falha fechada
- Login: se o evento não puder ser gravado, a sessão é revogada e a resposta é 503.
- Decisão `allow`: se não puder ser auditada, vira negação e a API responde 503.
- Negações continuam negações, mesmo se a gravação falhar.

## Integridade
- Não existe endpoint de aplicação para ler, alterar ou apagar eventos.
- No PostgreSQL, triggers bloqueiam `UPDATE`, `DELETE` e `TRUNCATE` em `audit_events`. A única exceção é a limpeza por retenção, que ativa uma configuração de transação local e registra um evento `audit.purged`.
- Limitação: um administrador do banco ainda pode desativar os triggers. Hash encadeado ou envio para armazenamento externo imutável ficam como evolução futura.

## Retenção e acesso
- Retenção recomendada: 180 dias. O CLI recusa menos de 30 dias.
- Acesso: somente por CLI local, com acesso ao banco.

```cmd
npm run db:migrate
npm run audit:events -- list --limit 20
npm run audit:events -- list --correlation <uuid>
npm run audit:events -- purge --days 180
```

## Cobertura de testes (`audit.test.ts`)
Login, falhas, rate limit, origem rejeitada, CSRF, logout, sessão ausente, forjada e expirada, acesso cruzado entre projetos (IDOR), revogação, falha da policy, recurso inexistente, correlação, falha fechada, sanitização, ausência de endpoints de auditoria e proteção append-only da migration.
