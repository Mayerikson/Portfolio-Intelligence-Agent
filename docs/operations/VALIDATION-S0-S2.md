# Validação ponta a ponta — S0, S1 e S2 (PostgreSQL real)

**Objetivo:** produzir as evidências que fecham as issues #18, #20, #21, #22 e #23. Os testes automáticos usam repositórios em memória. Este roteiro exercita migrations, transações, triggers e índices num PostgreSQL de verdade.

**Regras:** ambiente local apenas, sem dados reais. Não cole senha, hash, cookie ou token em issues ou comentários. Rode um comando por vez no CMD, na raiz do repositório.

## Resultado registrado

**Situação: FAIL. S0–S2 não estão homologados em PostgreSQL real.** Atualizado em 24/12/2026.

| Data | Commit | Ambiente | Resultado |
|---|---|---|---|
| 13/12/2026 | `c988f9f`, candidato da [PR #41](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/pull/41), não integrado | GitHub Actions, PostgreSQL 17.12 | 6 etapas PASS e 1 FAIL ([execução 49107091770](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/actions/runs/49107091770)) |
| — | `main` | PostgreSQL real | NOT RUN com registro. O texto da PR #41 relata queda da API quando o banco para |

Etapas aprovadas no candidato: migrations e repetição; backup, restauração e atualização; papel restrito da aplicação; retenção com registro; transação interrompida; e a mesma API viva após a queda do banco.

**Causa da falha em "sessions and persistence".** O roteiro esperava 422 ao arquivar um portfólio com projeto ativo e recebeu 400. Ele envia `content-type: application/json` sem corpo, e o Fastify recusa antes da regra de negócio (`FST_ERR_CTP_EMPTY_JSON_BODY`). Em teste isolado, em memória, na `main`, a mesma chamada sem esse cabeçalho devolve 422, `has_active_projects`. A interface web não envia o cabeçalho sem corpo. É, portanto, defeito do roteiro da PR #41.

**O que isso não prova.** As etapas seguintes à falha nunca rodaram: segredos na trilha, reinício com sessão ativa e logout. A correção do roteiro não foi executada em PostgreSQL. As correções da PR #41 também não estão na `main`.

**Para homologar, se o software for reaberto:** corrigir o cabeçalho no roteiro da PR #41 (`call`, usado nas duas chamadas de arquivamento), rodar o workflow e exigir todas as etapas PASS no mesmo commit.

## 1. Preparar o ambiente
```cmd
copy .env.example .env
```
Se o `.env` já existir, não sobrescreva. Gere o hash da senha do owner e coloque-o em `PIA_LOCAL_OWNER_PASSWORD_HASH` no `.env`, editando o arquivo com o Bloco de Notas:
```cmd
npm run auth:hash-password
```
```cmd
npm ci
```
```cmd
docker compose config
```
```cmd
docker compose up -d db
```
```cmd
docker compose ps
```
**Esperado:** `docker compose config` sem erro; o serviço `db` em estado `healthy`.

Antes de migrar, provisione as credenciais separadas conforme [Recuperação e privilégios PostgreSQL](POSTGRES-S0-S2-HARDENING.md). Execute a primeira passagem de 0005 com a credencial administrativa e use `pia_migrator` na repetição. Use somente `pia_app` no runtime.

## 2. Migrations (#18, #20, #21, #22, #23)
```cmd
npm run db:migrate
```
```cmd
npm run db:migrate
```
```cmd
docker compose exec db psql -U pia -d pia_dev -c "\dt"
```
**Esperado:** a primeira execução aplica as migrations 0001 a 0005; a segunda não reaplica nem falha; a lista de tabelas inclui `audit_events`, `portfolios` e `projects`, além das tabelas de sessões e grants.

Para conferir que a sessão não guarda o valor do cookie, liste a estrutura da tabela de sessões (use o nome mostrado no `\dt`):
```cmd
docker compose exec db psql -U pia -d pia_dev -c "\d NOME_DA_TABELA_DE_SESSOES"
```
**Esperado:** nenhuma coluna chamada token em texto puro; só um identificador interno e o hash do token.

## 3. Saúde da API (#18)
Terminal 1:
```cmd
npm run dev:api
```
Terminal 2:
```cmd
curl http://127.0.0.1:3001/health/live
```
```cmd
curl http://127.0.0.1:3001/health/ready
```
```cmd
docker compose stop db
```
```cmd
curl -i http://127.0.0.1:3001/health/ready
```
```cmd
docker compose start db
```
**Esperado:** `live` e `ready` respondem com status 200; com o banco parado, `ready` responde 503 com mensagem genérica, sem host, usuário ou stack trace; depois do `start`, volta a 200.

## 4. Autenticação e sessão (#20)
Terminal 3: `npm run dev:web`. Abra `http://localhost:5173/#portfolio`.

1. Entre com uma senha errada. **Esperado:** mensagem genérica de usuário ou senha inválidos.
2. Repita várias vezes seguidas. **Esperado:** em algum ponto a resposta passa a ser "muitas tentativas" (429), mesmo com a senha certa.
3. Aguarde o bloqueio acabar e entre com a senha correta. **Esperado:** acesso ao catálogo.
4. No navegador, abra DevTools, aba Application, Cookies. **Esperado:** o cookie da sessão com `HttpOnly` e `SameSite=Lax`.
5. Clique em **Sair** e recarregue. **Esperado:** volta para a tela de login.

## 5. Policy e isolamento (#21)
Descubra o ID do owner: DevTools, aba Network, resposta de `/api/auth/me`, campo `principal.id`. Se o hash do owner tiver sido gerado antes, o ID é o mesmo.
```cmd
npm run grants -- bootstrap
```
**Esperado:** `granted` na primeira vez e `already_granted` nas seguintes.

1. Entre no catálogo. **Esperado:** estado vazio ("Nenhum portfólio acessível").
2. Crie dois portfólios (A e B). **Esperado:** ambos aparecem, com as ações de editar e arquivar.
3. Liste os grants do owner e escolha o grant do portfólio B:
```cmd
npm run grants -- list ID_DO_OWNER
```
4. Revogue o grant do portfólio B:
```cmd
npm run grants -- revoke ID_DO_GRANT_DO_PORTFOLIO_B
```
5. Recarregue a lista. **Esperado:** só o portfólio A aparece, sem erro. O B não é acessível por nenhuma rota.

Opcional, para provar que nada vaza entre portfólios: tente abrir o portfólio B pelo link ou pela API. **Esperado:** "não encontrado ou sem permissão" (404), idêntico ao de um ID inexistente.

## 6. Auditoria (#22)
```cmd
npm run audit:events -- list --limit 30
```
**Esperado:** eventos de login (inclusive os de falha), decisões de acesso com `allow` e `deny`, `grant.created`, `grant.revoked` e os eventos `catalog.*`. Cada evento tem ator, ação, resultado, escopo e `correlationId`.

Procure segredos na saída:
```cmd
npm run audit:events -- list --limit 500 > auditoria.json
```
```cmd
findstr /I /C:"password" /C:"cookie" /C:"csrf" /C:"scrypt" auditoria.json
```
**Esperado:** nenhum valor secreto. Se houver correspondência, confirme se é só um nome de campo ou ação e nunca um valor. Apague o arquivo `auditoria.json` depois (não o commite).

Teste de append-only (cada comando deve falhar):
```cmd
docker compose exec db psql -U pia -d pia_dev -c "UPDATE audit_events SET reason = 'x'"
```
```cmd
docker compose exec db psql -U pia -d pia_dev -c "DELETE FROM audit_events"
```
```cmd
docker compose exec db psql -U pia -d pia_dev -c "TRUNCATE audit_events"
```
**Esperado:** as três operações são recusadas. Com a sessão autenticada de `pia_app`, confirme SQLSTATE 42501. O usuário de bootstrap observa a proteção do trigger.

Retenção (forneça a URL de `pia_retention` somente a este comando):
```cmd
npm run audit:events -- purge --days 29
```
**Esperado:** recusa, porque o mínimo é 30 dias.

## 7. Catálogo (#23)
Em `http://localhost:5173/#portfolio`:

1. Crie o portfólio "Portfolio Teste" com classificação Interno. **Esperado:** aparece na lista e o slug é sugerido a partir do nome.
2. Tente criar outro com o mesmo slug. **Esperado:** mensagem de identificador já em uso.
3. Abra o portfólio e crie um projeto interno e um projeto privado. **Esperado:** ambos aparecem; a classificação do projeto não pode ser menor que a do portfólio.
4. Edite o projeto e altere a situação. **Esperado:** a mudança persiste após recarregar.
5. Tente arquivar o portfólio com projetos ativos. **Esperado:** recusa com mensagem clara.
6. Arquive os projetos (com a confirmação) e depois o portfólio. **Esperado:** o portfólio some da lista; com "Incluir arquivados" ele volta, esmaecido e sem ações.
7. Crie de novo um portfólio com o mesmo slug do arquivado. **Esperado:** permitido.
8. Pare e reinicie a API. **Esperado:** os dados permanecem.
```cmd
docker compose exec db psql -U pia -d pia_dev -c "SELECT name, slug, status, archived_at FROM portfolios ORDER BY created_at"
```
**Esperado:** os registros arquivados continuam na tabela, com `archived_at` preenchido (não há exclusão física).

Confirme na auditoria os eventos `catalog.portfolio_created`, `catalog.project_created`, `catalog.project_updated`, `catalog.project_archived` e `catalog.portfolio_archived`, cada um com um `grant.created` correspondente nas criações.

## 8. Evidência a anexar em cada issue
| Issue | Anexar |
|---|---|
| #18 | Saída de `docker compose config`, `docker compose ps` (healthy), as respostas de `/health/ready` com o banco ligado e desligado e `npm run check` aprovado |
| #20 | Resultado dos passos 4.1 a 4.5 (sem expor o cookie) e as migrations aplicadas |
| #21 | Passos 5.1 a 5.5 e o 404 do portfólio revogado |
| #22 | Trecho da lista de eventos (sem dados sensíveis), os três erros de append-only e a recusa do `purge --days 29` |
| #23 | Passos 7.1 a 7.8 e o resultado da consulta SQL |

## 9. Limitações conhecidas
- Modo local de um único owner. Não há interface para gerenciar grants; o gerenciamento é pelo comando `npm run grants`.
- A interface web não tem testes automáticos; a verificação é este roteiro.
- O catálogo calcula as permissões de cada registro com algumas consultas por requisição. É adequado nesta escala e deve ser reavaliado se o volume crescer.
- Nenhum conector externo, provedor de IA ou escrita em sistemas externos existe. Isso só entra a partir da S3, com o ADR-012 aprovado.
