# Threat Model — PIA S1 (identidade e autorização)

**Status:** Rascunho para aprovação (issue #19)  
**Escopo:** runtime real da S0 (Fastify API, PostgreSQL, React/Vite) e fronteira S1.

## 1. Ativos
- Credenciais e sessões do usuário.
- Dados de portfólios e projetos (classificados `internal`, `restricted`, `private`).
- Trilha de auditoria.
- Segredos de ambiente (`.env`, tokens futuros).
- Código-fonte e documentação do projeto.

## 2. Fronteiras de confiança
1. Navegador do usuário ↔ API (não confiável).
2. API ↔ PostgreSQL (confiável, rede local em loopback).
3. API ↔ conectores externos (fora de escopo até S3).
4. Conteúdo recuperado/externo (sempre dado não confiável).

## 3. Ameaças e mitigações
| ID | Ameaça | Mitigação | Risco residual |
|---|---|---|---|
| T1 | Acesso sem autenticação a rotas protegidas | Deny-by-default; teste de rota sem principal | Baixo |
| T2 | Sequestro/fixação de sessão | ID opaco aleatório, rotação no login, cookie HttpOnly/Secure/SameSite | Baixo |
| T3 | CSRF | Token CSRF em operações de escrita; SameSite | Baixo |
| T4 | CORS permissivo | Allowlist de origem; sem `*` com credenciais | Baixo |
| T5 | IDOR / leitura cruzada entre projetos | Policy layer na API/serviço; filtro de escopo no SQL; testes de acesso cruzado | Médio até #21 |
| T6 | Escalada por grant mal definido | Grants explícitos por escopo; ambiguidade resulta em deny | Médio |
| T7 | Vazamento de segredos em logs/prompts | Redação de cabeçalhos e campos; sem corpo completo em auditoria | Baixo |
| T8 | Uso do modo local em ambiente público | Bloqueio por configuração; bind em loopback; documentação | Médio |
| T9 | Enumeração de recursos | Retornar 404 para recursos fora do escopo | Baixo |
| T10 | Adulteração da auditoria | Sem endpoints de escrita/edição de eventos; permissões de banco restritas | Médio |
| T11 | Dependência vulnerável (supply chain) | `npm ci`, lockfile, `npm audit`, Dependabot com revisão individual | Médio |
| T12 | Prompt injection em conteúdo recuperado (futuro) | Conteúdo tratado como dado; allowlist de ferramentas; sem ferramentas de escrita | Fora de escopo até S6 |

## 4. Matriz de testes de acesso não autorizado
- Requisição sem sessão resulta em 401.
- Sessão expirada resulta em 401.
- Sessão revogada deixa de funcionar imediatamente.
- Principal sem grant não lê o projeto (404).
- Grant do projeto A não concede acesso ao projeto B.
- Grant revogado nega leituras futuras.
- Falha ou ausência de policy resulta em negação.
- Eventos de auditoria não contêm tokens, cookies ou credenciais.
- Tentativas negadas geram evento com resultado verificável.

## 5. Resposta a incidente (mínimo)
1. Revogar sessões e grants afetados.
2. Rotacionar segredos expostos.
3. Preservar trilha de auditoria.
4. Registrar causa, impacto e correção no histórico do projeto.

## 6. Dados e ambientes
- Desenvolvimento: dados sintéticos; credenciais locais descartáveis.
- Nenhum dado privado ou deploy público antes de #19–#22 concluídas e verificadas.
- Retenção de auditoria: a definir no ADR-010 (questão aberta).

## 7. Limitações
Este documento é uma baseline de planejamento; não é auditoria, certificação ou garantia de segurança.
