# Integrações e Conectores

Nenhuma fonte é conectada por padrão. Cada integração futura exige autorização explícita, escopo mínimo, credencial apropriada, política de revogação e auditoria.

## Candidatos futuros
GitHub (repositórios, commits, issues, PRs, releases e Actions autorizados); documentos e pastas selecionados; ferramentas de gestão de tarefas; comunicação somente em canais/conversas especificamente autorizados.

## Contrato conceitual de conector
Identidade; recursos/operações; escopos; classificação; paginação; limites de taxa; checkpoints; erros; exclusão; auditoria; testes de contrato; revogação.

## Segurança e escrita
Leitura é o padrão. Tokens ficam em armazenamento seguro e nunca em repositório, logs ou prompts. Escrita exige capacidade separada, preview, aprovação por ação e, quando aplicável, rollback. Revogação interrompe sincronizações futuras.

**Fase atual:** nenhum conector será instalado, autenticado ou executado. Sincronização bidirecional não é requisito do MVP.
