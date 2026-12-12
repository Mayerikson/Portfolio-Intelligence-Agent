# ADR-010 — Identidade, autenticação e sessão do usuário (S1)

**Status:** Proposto — aguarda aprovação do owner  
**Data:** 2026-12-11  
**Issue:** #19  
**Relacionados:** ADR-003 (identidade independente do agente), ADR-009 (fundação técnica)

## Contexto
A S0 entrega apenas health checks e não é uma fronteira de autenticação. Antes de qualquer dado privado ou catálogo (#23), o PIA precisa de principal autenticado, sessão e autorização no servidor. A identidade `independent` (ADR-003) refere-se ao agente PIA e não define como o usuário faz login.

## Opções
| Opção | Vantagens | Riscos |
|---|---|---|
| A. Single-owner local primeiro (credencial local, sem provedor externo) | Menor superfície, sem dependência externa, rápido de testar | Não serve para multiusuário; exige modo explícito de desenvolvimento |
| B. Provedor gerenciado (OIDC) desde já | Escala para multiusuário, MFA pronto | Dependência externa, custo e decisão de provedor ainda em aberto |
| C. Login via GitHub OAuth | Reaproveita conta existente | Acopla identidade ao GitHub e amplia escopo de tokens |

## Decisão proposta
Adotar a **Opção A como primeira etapa**, atrás de uma interface de autenticação neutra a provedor (`AuthAdapter`), de modo que a migração para OIDC (Opção B) não altere o domínio. O modo local:
- é restrito a `127.0.0.1` e a ambientes de desenvolvimento;
- é bloqueado por configuração em qualquer ambiente com HTTPS/público;
- nunca é tratado como autenticação de produção.

## Principal e grants
- `Principal`: `id`, `kind` (`user`), `displayName`, `status`.
- `AccessGrant`: `principalId`, `scopeType` (`portfolio` | `project`), `scopeId`, `actions[]`, `grantedBy`, `grantedAt`, `revokedAt`.
- Grant de um projeto não concede acesso a outro. Ausência, ambiguidade ou falha de policy resulta em negação.

## Sessão
- Identificador opaco e aleatório; armazenado no servidor (PostgreSQL), nunca JWT com dados sensíveis.
- Expiração absoluta e por inatividade; revogação imediata no logout e por ação administrativa.
- Cookie `HttpOnly`, `Secure` em HTTPS, `SameSite=Lax` (ou `Strict` quando viável).
- Proteção CSRF por token em requisições que alteram estado.
- CORS com allowlist explícita de origem.

## Segredos e dados
- Segredos apenas em variáveis de ambiente; nunca em Git, logs, prompts ou fixtures.
- Classificação: `internal`, `restricted`, `private`.
- Nenhuma fonte privada é conectada antes da aprovação deste ADR e da conclusão de #20–#22.

## Consequências
- #20 implementa `Principal`, `AuthAdapter` local e ciclo de sessão.
- #21 implementa policy layer deny-by-default.
- #22 implementa auditoria e testes de regressão de segurança.
- Provedor gerenciado e MFA ficam como decisão futura, registrada em novo ADR.

## Questões abertas para o owner
1. Confirmar a Opção A como etapa inicial?
2. Haverá multiusuário no MVP ou apenas o owner?
3. Prazo de expiração desejado (absoluto e por inatividade)?
4. Provedor OIDC preferido para a etapa seguinte?

## Aprovação
- [ ] Aprovado pelo owner (@Mayerikson) em: ____/____/______
