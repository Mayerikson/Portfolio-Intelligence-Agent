# Segurança e Privacidade

## Ativos e ameaças
Ativos: credenciais, código, documentos, estratégia, dados de clientes, decisões e histórico. Ameaças: prompt injection; exfiltração entre projetos; credenciais expostas; permissões excessivas; supply-chain, slopsquatting; envenenamento de memória; respostas fabricadas; abuso de conectores; logs sensíveis.

## Controles pré-implementação
1. Autorização antes da recuperação e antes de qualquer ação.
2. Separação de contexto e classificação por projeto.
3. Conteúdo externo tratado como dado não confiável.
4. Allowlist de ferramentas; deny-by-default.
5. Segredos fora de prompts, código, fixtures e telemetria.
6. Redação de dados sensíveis em logs.
7. Dependências fixadas e verificadas.
8. Testes de exfiltração, injection e acesso cruzado.
9. Retenção mínima, exportação e exclusão auditáveis.
10. Plano de incidentes e revogação de tokens.

## Compartilhamento
Padrão é negar. Compartilhar apenas abstrações sanitizadas, com proveniência e validação. Se sensibilidade ou permissão forem incertas, não compartilhar.

Este documento é baseline de projeto, não auditoria ou certificação.
