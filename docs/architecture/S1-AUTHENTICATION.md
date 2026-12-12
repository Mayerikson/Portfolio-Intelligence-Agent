# PIA S1 — Autenticação e sessão (issue #20)

**Status:** implementação em revisão. Baseada na decisão proposta no ADR-010 (modo local single-owner).  
**Limite:** não é autenticação de produção. Não expor à internet.

## O que foi implementado
- Contratos Zod (`Principal`, login, resposta de sessão) em `packages/contracts/src/auth.ts`.
- `AuthAdapter` neutro a provedor e adapter local single-owner (senha com scrypt).
- Sessões opacas no PostgreSQL (`auth_sessions`); somente o hash SHA-256 do token é armazenado.
- Expiração absoluta (padrão 480 min) e por inatividade (padrão 30 min), revogação e logout.
- Cookie `HttpOnly`, `SameSite=Lax`; `Secure` e prefixo `__Host-` quando `PIA_COOKIE_SECURE=true`.
- Proteção CSRF por token no header `x-csrf-token` para métodos que alteram estado.
- Verificação de `Origin` no login, limite de 5 falhas por minuto por IP e `Cache-Control: no-store`.
- Decorador `app.authenticate` para proteger futuras rotas (deny-by-default por rota).
- O modo local recusa iniciar se `HOST` não for loopback.

## Rotas
| Método | Rota | Proteção |
|---|---|---|
| POST | `/auth/login` | pública, com limite de tentativas |
| GET | `/auth/me` | sessão válida |
| POST | `/auth/logout` | sessão válida + CSRF |

## Configuração local
1. `npm run auth:hash-password` e copie a linha gerada para o `.env` local.
2. `docker compose up -d db`
3. `npm run db:migrate`
4. `npm run dev:api`

## Fora de escopo
Policy layer e grants (#21), auditoria de eventos (#22), MFA e provedor OIDC.
