# Portfolio Intelligence Agent (PIA)

**Documentação oficial — v0.1.0 | Estado: especificação, não implementado**

Agente interno de inteligência de portfólio para organizar informações autorizadas sobre projetos, decisões, riscos, dependências e aprendizados, produzindo análises rastreáveis e recomendações para apoiar o decisor.

## Decisões aprovadas
- Escopo: `portfolio`.
- Autonomia: `assisted` — analisa e recomenda; ações relevantes exigem aprovação humana.
- Identidade: `independent` — consultor interno independente, sem alegar vínculo com consultorias reais.
- Organização: repositório novo e independente.
- Fase atual: documentação e planejamento; nenhuma funcionalidade autorizada.

## Princípio central
Transformar evidências dispersas em memória organizacional rastreável. Uma lição de um projeto pode sugerir hipótese para outro, mas não será copiada como verdade sem verificar contexto, permissões, validade e evidências.

## Documentos
- [Visão](docs/PRODUCT-VISION.md) · [Requisitos](docs/REQUIREMENTS.md) · [Arquitetura](docs/ARCHITECTURE.md)
- [Modelo de conhecimento](docs/KNOWLEDGE-MODEL.md) · [Integrações](docs/INTEGRATIONS.md)
- [Governança](docs/GOVERNANCE.md) · [Segurança e privacidade](docs/SECURITY-PRIVACY.md)
- [Identidade](docs/AGENT-IDENTITY.md) · [Observabilidade](docs/OBSERVABILITY.md)
- [Avaliação](docs/EVALUATION.md) · [Modelo operacional](docs/OPERATING-MODEL.md)
- [Roadmap](ROADMAP.md) · [Backlog](BACKLOG.md) · [Riscos](docs/RISK-REGISTER.md)
- [Glossário](docs/GLOSSARY.md) · [Validação](docs/VALIDATION-PLAN.md) · [ADRs](docs/decisions/README.md)

## Não objetivos da v0.1.0
Não construir agentes executores, automatizar deploys, alterar código de projetos, compartilhar segredos, conectar contas sem autorização, realizar ações financeiras ou operacionais, nem substituir decisões humanas.

Esta publicação documental não representa software funcional, integração ativa, auditoria concluída ou certificação de segurança.
