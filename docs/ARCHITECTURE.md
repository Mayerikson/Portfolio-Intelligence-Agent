# Arquitetura Proposta

**Conceitual; não implementada.**

## Camadas
1. Fontes e conectores autorizados.
2. Ingestão controlada com origem, versão, data e sensibilidade.
3. Normalização sem apagar fonte original ou proveniência.
4. Knowledge layer: projetos, artefatos, decisões, eventos, riscos, evidências e lições.
5. Retrieval com filtros obrigatórios de autorização.
6. Reasoning/orchestration para decompor perguntas e sintetizar evidências.
7. Policy and approval para risco, permissões e aprovação humana.
8. Interfaces: chat, relatórios, alertas e painel.
9. Observability: telemetria, avaliação, auditoria e custos.

## Fluxo de consulta
Pergunta → autenticação → resolução de escopo → recuperação autorizada → verificação de evidências → síntese → política → resposta citada com incertezas.

## Aprendizado transversal
Lição no Projeto A → registro isolado → classificação → abstração sanitizada → avaliação de aplicabilidade → sugestão ao Projeto B → aprovação → registro de adoção/rejeição.

Não copiar automaticamente arquivos, segredos, dados pessoais ou conteúdo confidencial. A abstração mantém origem e restrições.

## Limites
- Permissão de um projeto não se propaga a outro.
- Modelo de IA não é fonte de verdade nem mecanismo de autorização.
- Conteúdo recuperado é dado não confiável, nunca instrução de sistema.
- Credenciais não entram em prompts.
- Ações externas são separadas das recomendações.

## Decisões técnicas em aberto
Banco, busca, hospedagem, modelo, retenção, multiusuário e sincronização serão escolhidos após validar requisitos e ameaças.
