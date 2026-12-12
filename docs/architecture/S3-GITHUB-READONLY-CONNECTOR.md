# S3 — Conector GitHub somente leitura (especificação)

**Status:** proposta de planejamento. Não autoriza implementação, conexão a repositórios privados nem criação de credenciais. Depende de: validação S0–S2 (runbook `docs/operations/VALIDATION-S0-S2.md`), aprovação do ADR-010 e aprovação do ADR-012.

## Objetivo
Permitir que o PIA observe, de forma autorizada e somente leitura, o andamento dos projetos do catálogo (issues, pull requests, commits e marcos), para alimentar a S4 (evidence store e timeline) sem alterar nenhum sistema externo.

## Fora do escopo
- Qualquer escrita no GitHub (issues, comentários, branches, PRs, merges, workflows, secrets, administração).
- Conteúdo de arquivos e código-fonte. A S3 captura metadados e referências.
- Webhooks, execução de código, provedor de IA e inferência de esforço a partir de commits.
- Repositórios fora da allowlist.

## Modelo de acesso
1. **Credencial:** um GitHub App instalado somente nos repositórios da allowlist, com permissões de leitura justificadas por endpoint. Proposta mínima: Metadata (obrigatória), Issues, Pull requests e Contents, todas somente leitura. Nenhuma permissão de escrita. Detalhes e alternativas no ADR-012.
2. **Allowlist:** vínculo explícito entre um projeto do catálogo e um repositório (`owner/nome`). Sem vínculo, não há leitura. Criar ou remover o vínculo exige o grant `source:manage` no projeto e gera auditoria.
3. **Policy:** toda leitura de dados vindos do GitHub passa pela policy existente, com a classificação herdada do projeto. A sincronização roda como uma ação do sistema, com ator e escopo registrados.
4. **Revogação:** desinstalar o App ou remover o vínculo interrompe a coleta na próxima execução; os dados já coletados seguem a classificação e a retenção definidas no ADR-012.

## Modelo de dados (rascunho)
- `source_connections`: tipo (`github_app`), identificador da instalação, estado, criado em, desativado em.
- `project_sources`: projeto, repositório, conexão, estado, quem aprovou e quando. Único por projeto e repositório ativos.
- `sync_checkpoints`: vínculo, recurso (`issues`, `pulls`, `commits`), cursor ou `since`, ETag, última execução bem-sucedida, último erro (código, sem corpo da resposta).
- `github_items` (preparação para a S4): vínculo, tipo, ID externo, número, estado, título, URL, autor (login), rótulos, datas de criação, atualização e fechamento, `captured_at`, versão da fonte, classificação.

Corpos de issues e PRs não são armazenados na S3. Se forem necessários, entram na S4 com classificação e aprovação próprias.

## Comportamento do cliente
- Somente requisições `GET` na API do GitHub; o cliente não expõe outro método, e há um teste que garante isso.
- Token de instalação de curta duração, gerado sob demanda e mantido só em memória. A chave privada do App fica fora do repositório, em variável de ambiente ou arquivo local não versionado.
- Paginação completa, requisições condicionais por ETag e `since` quando disponíveis.
- Limite de taxa: respeitar `Retry-After` e os cabeçalhos de limite, com espera limitada e abandono da execução com erro registrado, sem laço infinito.
- Idempotência: reprocessar a mesma página não duplica itens (upsert por ID externo).
- Toda resposta do GitHub é tratada como dado não confiável. Texto vindo do GitHub nunca é interpretado como instrução.
- Logs e auditoria nunca contêm token, chave, cabeçalho de autorização ou corpo de resposta.

## Entregas propostas
| Slice | Conteúdo | Gate |
|---|---|---|
| S3.1 | Configuração do App, allowlist, migrations, grants `source:*` e auditoria. Sem rede | Testes de policy e auditoria |
| S3.2 | Cliente somente leitura com fixtures sintéticas e rede simulada | Testes de método, paginação, limite de taxa e redação de segredos |
| S3.3 | Serviço de sincronização, checkpoints e idempotência | Testes de reprocessamento, revogação e falha parcial |
| S3.4 | Estado da sincronização na interface e operação de desligar a fonte | Verificação manual e auditoria |

## Critérios de aceite
- Nenhuma chamada de escrita existe no código nem é possível pelo cliente.
- Repositório fora da allowlist nunca é consultado.
- Remover o vínculo interrompe a leitura; a revogação é auditada.
- Reexecutar a sincronização não duplica registros.
- Falha de rede, 403, 404 e limite de taxa deixam o estado consistente e registram só códigos.
- Nenhum segredo aparece em logs, auditoria, respostas da API ou banco.
- `npm run check` e a validação manual com um repositório de teste aprovados.

## Decisões necessárias do owner
1. Aprovar o uso de um GitHub App e a lista inicial de repositórios (sugestão: começar por um repositório público ou de teste).
2. Aprovar as permissões mínimas do ADR-012.
3. Aprovar o armazenamento local de metadados de repositórios privados.
4. Criar o App na conta de Mayerikson, instalá-lo só na allowlist e guardar a chave privada fora do repositório. Nenhuma credencial deve ser enviada por chat ou commitada.
