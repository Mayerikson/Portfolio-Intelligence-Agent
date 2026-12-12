# ADR-012 — Credenciais e dados do conector GitHub (S3)

**Estado:** Proposto — aguarda aprovação do owner  
**Data:** 2026-12-11  
**Relacionados:** ADR-009 (fundação técnica), ADR-010 (identidade e sessão), ADR-011 (papel do PIA), `docs/architecture/S3-GITHUB-READONLY-CONNECTOR.md`

## Contexto
O plano de execução prevê um conector GitHub somente leitura, com allowlist e permissões mínimas, e proíbe permissões de escrita. A conexão com repositórios privados só pode começar depois dos gates de S1 e S2 e da decisão sobre como autenticar e que dados guardar.

## Opções de credencial
| Opção | Vantagens | Riscos |
|---|---|---|
| A. GitHub App instalado só na allowlist | Permissões por repositório e por recurso; tokens de instalação de curta duração; revogação desinstalando | Exige criar e manter o App e a chave privada |
| B. Fine-grained personal access token | Simples de criar; limitado a repositórios escolhidos | Ligado à conta pessoal; vida longa se não houver rotação; mais fácil de vazar |
| C. OAuth de usuário | Reaproveita o login | Escopo amplo; acopla identidade e coleta; rejeitado no ADR-010 para login |

## Decisão proposta
1. Adotar a **Opção A**. O token de instalação é gerado sob demanda, mantido só em memória e nunca persistido ou registrado.
2. Permissões iniciais, todas **somente leitura**: Metadata, Issues, Pull requests e Contents (necessária para listar commits). Nenhuma permissão de escrita, de administração, de secrets, de workflows ou de Actions. Mudar a lista exige novo ADR.
3. A chave privada do App fica fora do Git e das imagens, em variável de ambiente ou arquivo local com permissão restrita. Rotação a cada mudança de pessoa ou suspeita de vazamento.
4. **Dados armazenados:** metadados e referências (tipo, ID, número, estado, título, URL, login do autor, rótulos, datas). Não são armazenados código, conteúdo de arquivos, corpo de issues ou PRs, nem e-mails de commit. Ampliar isso exige aprovação e classificação na S4.
5. **Classificação:** os dados herdam a classificação do projeto vinculado e passam pela policy existente, como qualquer outro dado do catálogo.
6. **Retenção e revogação:** ao desvincular o repositório, a coleta para; os dados já coletados permanecem sob a mesma classificação até uma exclusão aprovada pelo owner, registrada na auditoria. A política de exclusão definitiva fica para um ADR da S4.
7. **Entrada não confiável:** todo texto do GitHub é dado, nunca instrução. Isso vale também para a futura camada de IA.
8. A sincronização é acionada pelo owner ou por rotina local aprovada. Webhooks ficam fora do escopo inicial.

## Consequências
- Positivas: menor superfície de ataque, revogação simples, nenhuma escrita possível.
- Custos: criar e operar o App; a chave privada vira um segredo a proteger.
- Riscos residuais: o repositório de metadados continua sensível; dependência da API do GitHub e de seus limites.

## Questões abertas para o owner
1. Confirmar a Opção A (GitHub App)?
2. Quais repositórios entram primeiro (sugestão: um repositório de teste)?
3. Aceita guardar localmente os metadados de repositórios privados descritos acima?
4. Quem poderá criar e remover vínculos de fonte (apenas o owner)?

## Aprovação
- [ ] Aprovado pelo owner (@Mayerikson) em: ____/____/______
