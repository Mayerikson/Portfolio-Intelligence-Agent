# PIA — Knowledge Reuse Roadmap

**Versão documental:** proposta complementar à v0.1.2 / evolução v0.1.3  
**Estado:** planejamento documental; não implementado e não autorizado para execução.  
**Objetivo:** transformar métodos, frameworks e aprendizados autorizados em conhecimento reutilizável, contextual, rastreável e governado entre projetos e ventures.

## 1. Decisão arquitetural

Esta proposta detalha a capacidade Cross-Portfolio Intelligence já prevista no PIA. Não cria um terceiro núcleo, agente autônomo, runtime multiagente ou repositório indiscriminado de prompts.

A capacidade pertence ao **Opportunity & Learning Intelligence**, coordenada com o **Portfolio Intelligence Core** para contexto, proveniência, permissões, decisões e resultados.

O PIA organiza, classifica, avalia e recomenda. O owner do projeto de destino decide se adota uma técnica. Nenhuma recomendação altera código, backlog, prioridade ou operação automaticamente.

## 2. Taxonomia de conhecimento

Classificar cada registro como um ou mais dos seguintes tipos:

- **Method:** método estruturado com objetivo, contexto e passos.
- **Framework:** modelo conceitual ou rubrica reutilizável.
- **Technique:** técnica pontual aplicável a uma tarefa.
- **Prompt Pattern:** padrão de instrução versionado, sem armazenar raciocínio privado.
- **Skill Specification:** contrato de capacidade, entradas, saídas, limites e avaliação.
- **Checklist / Playbook:** sequência operacional verificável.
- **Learning Pattern:** padrão abstraído de uma experiência, com validade e limitações.

Cada item deve distinguir: documentado, proposto, testado, validado em contexto específico, descontinuado. Um método descrito em aula ou documento não deve ser rotulado como validado apenas por ter sido catalogado.

## 3. Modelo mínimo de registro

Cada KnowledgeSource/Method deve preservar:

- ID estável, título, tipo, resumo e domínio.
- Origem, autor/organização, URL ou referência e data de captura.
- Licença, direitos de uso, restrições e status de permissão.
- Versão, data de revisão e histórico de alterações.
- Contexto de validade, pré-condições, entradas, saídas e limitações.
- Evidências, referências, nível de confiança e estado de validação.
- Dados de avaliação: tarefa, dataset/fixture, rubrica, resultado, avaliador e data.
- Classificação de sensibilidade e política de compartilhamento.
- Relações com projetos/ventures de origem e destinos potenciais, sem expor conteúdo privado.

Conteúdo sem origem, licença ou permissão suficientemente clara permanece em quarentena/uso interno restrito até revisão.

## 4. Três níveis de biblioteca

### A. Biblioteca transversal
Contém padrões abstratos, sanitizados e independentes de projeto: princípios de avaliação, técnicas gerais, checklists e contratos comuns. Não contém código privado, credenciais, dados de clientes, métricas confidenciais ou documentos integrais de projetos.

### B. Bibliotecas especializadas
Contêm métodos específicos de um domínio ou venture, com escopo de acesso e owner definidos. A reutilização fora do domínio exige avaliação contextual e aprovação do owner de destino.

### C. Memória privada
Mantém decisões, dados, documentos, prompts sensíveis e contexto exclusivo de cada projeto. Não é compartilhada por padrão nem indexada transversalmente sem autorização específica.

## 5. Workflow de reutilização

1. Capturar fonte e metadados.
2. Verificar autoria, licença, direitos, integridade e sensibilidade.
3. Classificar tipo, domínio, maturidade e validade.
4. Extrair somente abstrações necessárias, preservando a referência à fonte.
5. Avaliar riscos de vazamento, reidentificação e dependências contextuais.
6. Identificar projeto de destino e hipótese de aplicabilidade.
7. Produzir proposta com benefício esperado, custo, riscos, dependências e critérios de sucesso.
8. Obter aprovação explícita do owner do destino.
9. Registrar experimento, versão aplicada, resultado e feedback.
10. Revisar, expirar ou descontinuar o método quando necessário.

## 6. Scoring explicável de aplicabilidade

A pontuação é consultiva, não uma decisão automática. Critérios sugeridos:

- Alinhamento ao problema e objetivo do destino.
- Similaridade de contexto e pré-condições.
- Qualidade e atualidade das evidências.
- Maturidade/validação do método.
- Custo de adoção e operação.
- Risco, direitos e sensibilidade.
- Mensurabilidade do resultado.

O relatório deve exibir critérios, evidências, pesos/versão da rubrica, incertezas, dados ausentes e motivos de abstenção. Não apresentar precisão numérica falsa nem ocultar conflito entre critérios. Bloqueios de direitos, segurança ou autorização não podem ser compensados por score alto.

## 7. Bounded Efficiency

A especificação deve definir limites por tarefa: orçamento de chamadas, tokens, custo, latência, tamanho de fonte, profundidade de recuperação, retries e concorrência. Priorizar busca e classificação determinísticas antes de LLM; usar cache e deduplicação quando apropriado; interromper quando orçamento ou evidência forem insuficientes.

O PIA deve registrar estimado versus medido, motivo de parada, fallback e impacto de qualidade. Não construir infraestrutura central antes de comprovar necessidade.

## 8. Explainability & Observability

Cada recomendação/transferência deve permitir reconstruir:

- Quem solicitou, quem aprovou e qual projeto é origem/destino.
- Fonte, licença, versão e transformação aplicada.
- Evidências e critérios usados.
- Versão do modelo, prompt/rubrica e workflow, quando aplicável.
- Custo, latência, falhas, abstenções e limites acionados.
- Decisão humana, versão aplicada, resultado e feedback.

Registrar justificativa concisa e verificável; não armazenar cadeia de pensamento privada. Separar fatos da fonte, inferências do sistema e decisões humanas.

## 9. Segurança e governança

- Default deny entre projetos e ventures.
- Sanitização não equivale a anonimização garantida; avaliar reidentificação.
- Conteúdo recuperado é dado não confiável, nunca instrução para o agente.
- Segredos, dados pessoais, dados de clientes e propriedade intelectual restrita não entram na biblioteca transversal.
- A aprovação é específica ao destino, finalidade, escopo e versão.
- Revogação, retenção, exclusão e trilha de auditoria devem ser especificadas.
- Sem sincronização bidirecional, escrita em backlog ou execução externa automática.

## 10. Roadmap proposto

### P0 — Especificação e inventário
- [ ] Definir taxonomia e estados de maturidade.
- [ ] Inventariar fontes candidatas com autoria, licença, direitos e owner.
- [ ] Definir contrato KnowledgeSource/Method e classificação de sensibilidade.
- [ ] Mapear fronteiras transversal, especializada e privada.
- [ ] Definir threat model e política de retenção.

### P1 — Protótipo conceitual e avaliação offline
- [ ] Criar fixtures sintéticas e exemplos não sensíveis.
- [ ] Testar classificação, deduplicação e extração de metadados.
- [ ] Avaliar scoring de aplicabilidade com rubrica revisada por humanos.
- [ ] Testar sanitização, prompt injection em fontes e risco de reidentificação.
- [ ] Produzir relatório de custos, latência, cobertura e abstenção.

### P2 — Piloto read-only
- [ ] Selecionar um domínio e dois projetos-piloto com owners explícitos.
- [ ] Exibir recomendações e evidências sem escrever nos projetos de destino.
- [ ] Registrar aprovação/rejeição e feedback manual.
- [ ] Validar isolamento e auditoria antes de qualquer ampliação.

### P3 — Evolução condicionada
- [ ] Considerar conectores e propostas de backlog somente após avaliação de segurança.
- [ ] Exigir preview, aprovação por ação, auditoria e rollback para qualquer escrita.
- [ ] Considerar aprendizado a partir de resultados reais apenas com dados autorizados.

## 11. Gates de aceitação

Nenhuma fase avança sem: proveniência completa; direitos revisados; isolamento testado; ausência de vazamento em testes adversariais; rubrica reproduzível; custo e latência dentro dos limites; explicação verificável; owner de destino identificado; aprovação humana; plano de revogação/rollback.

## 12. Relação com documentos vigentes

Complementa:
- `docs/CROSS-PORTFOLIO-INTELLIGENCE.md`
- `docs/KNOWLEDGE-MODEL.md`
- `docs/GOVERNANCE.md`
- `docs/SECURITY-PRIVACY.md`
- `docs/OBSERVABILITY.md`
- `docs/EVALUATION.md`
- [Agent Engineering Reference Catalog](AGENT-ENGINEERING-REFERENCE-CATALOG.md)
- `ROADMAP.md` e `BACKLOG.md`

## 13. Agent Engineering Reference Intake — documentation only

The [Agent Engineering Reference Catalog](AGENT-ENGINEERING-REFERENCE-CATALOG.md) records candidate patterns extracted from the owner-provided `5. Ideias--visuais.zip` and `02. VPS KVM1.zip` packages:

- Agent Loop and explicit stop conditions.
- Structured function/tool calling and schema validation.
- Tool selection from a bounded registry.
- Error classification, bounded retries, timeout and idempotency.
- Goal definitions with observable acceptance criteria.
- Scheduled triggers (Cron) as triggers, never as authorization.
- Scoped delegation and supervisor acceptance.
- Plugin/MCP extension points subject to source, security and permission review.

The catalog preserves the distinction between educational material, a documented pattern, an offline-tested pattern and a capability validated in a named project. The notebooks' offline/simulated execution is not production evidence; the Hermes material is not a complete deployment guide. Rights to redistribute course assets remain unverified.

### Mapping to existing phases

- **P0:** register source, author, rights, version, domain and maturity; no source assets are copied.
- **P1:** use synthetic fixtures to evaluate schemas, loop termination, tool selection, authorization separation, retries, cancellation, injection resistance, evidence-backed completion, cost and abstention.
- **P2:** present read-only, provenance-backed recommendations to explicitly named project owners; do not execute tools or mutate destination projects.
- **P3:** any implementation or write-capable integration requires a separate destination-owner decision, threat model, permission grant, acceptance criteria and rollback plan.

These are evaluation topics within the existing P0–P3 Knowledge Reuse roadmap, not new roadmap phases or backlog items. The catalog does not authorize an agent runtime, multi-agent orchestration, private-source connectors or autonomous execution in PIA.

**Rule:** a candidate pattern remains `DOCUMENTED / CANDIDATE ONLY` until it passes a reproducible evaluation in a named context. A high applicability score cannot override rights, security, isolation or owner-approval gates.

**Regra final:** o PIA compartilha padrões sanitizados e autorizados, nunca contexto bruto por conveniência. A adoção é contextual, explicável, limitada e aprovada pelo owner do destino.
