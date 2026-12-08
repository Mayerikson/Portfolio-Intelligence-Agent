# Integrações e Conectores

Nenhuma fonte é conectada por padrão. Cada integração exige autorização explícita, escopo mínimo, credencial apropriada e política de revogação.

## Candidatos futuros
- GitHub: repositórios, commits, issues, PRs, releases e Actions autorizados.
- Documentos: arquivos e pastas selecionados.
- Gestão de tarefas: projetos, tarefas, responsáveis e datas.
- Comunicação: somente canais e conversas especificamente autorizados.

## Contrato de conector
Identidade; recursos/operações; escopos; classificação; paginação; limites de taxa; checkpoints; erros; exclusão; auditoria; testes de contrato.

## Segurança
Tokens em armazenamento seguro; nunca em repositório, logs ou prompts. Preferir leitura. Escrita exige capacidade separada e aprovação por ação. Revogação interrompe sincronizações futuras.

**Fase atual:** nenhum conector será instalado, autenticado ou executado.
