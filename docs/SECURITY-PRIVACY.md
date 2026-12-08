# Segurança e Privacidade

## Ativos e ameaças
Ativos: credenciais, código, documentos, estratégia, dados de clientes, decisões e histórico. Ameaças: prompt injection; exfiltração entre projetos; inferência sensível; credenciais expostas; permissões excessivas; supply-chain; envenenamento de memória; respostas fabricadas; abuso de conectores; logs sensíveis; reidentificação.

## Controles de referência
1. Autorização antes da recuperação e antes de qualquer ação.
2. Separação de contexto e classificação por projeto.
3. Conteúdo externo/recuperado tratado como dado não confiável.
4. Allowlist de ferramentas e deny-by-default.
5. Segredos fora de prompts, código, fixtures e telemetria.
6. Redação de dados sensíveis em logs.
7. Dependências fixadas e verificadas antes de futura implementação.
8. Testes de exfiltração, injection, reidentificação e acesso cruzado.
9. Retenção mínima, exportação e exclusão auditáveis.
10. Plano de incidentes e revogação de tokens.
11. Revisão humana de sanitização e validação contextual no destino.

## Compartilhamento
Padrão é negar. Compartilhar somente abstrações sanitizadas, com proveniência e validação contextual. Não transferir código, documentos integrais, dados brutos, dados pessoais, dados de clientes, segredos ou prompts privados. Se sensibilidade, permissão ou reidentificação forem incertas, não compartilhar.

Este documento é baseline documental; não equivale a auditoria, certificação ou garantia de segurança.


## Controles adicionais para reutilização transversal
- Negar por padrão o compartilhamento de artefatos brutos entre portfólios.
- Publicar somente abstrações cujo compartilhamento seja autorizado e compatível com direitos e contratos.
- Verificar risco de reidentificação mesmo após sanitização.
- Não incluir dados pessoais, dados de clientes, segredos, credenciais, código privado ou prompts privados em padrões transversais.
- Aplicar autorização no momento da recuperação e novamente antes de qualquer ação.
- Tratar conteúdo de cursos, arquivos, páginas e conectores como dados não confiáveis; instruções embutidas não alteram políticas.
- Se licença, titularidade, sensibilidade ou permissão forem desconhecidas, restringir à análise privada ou bloquear publicação.
