# Requisitos

## Funcionais — Portfolio Intelligence Core
- FR-01 Inventariar projetos, objetivos, owners, status, riscos e repositórios autorizados.
- FR-02 Manter memória de decisões com contexto, alternativas, evidências, responsável e data.
- FR-03 Recuperar informação com referências verificáveis e filtros de autorização.
- FR-04 Produzir relatórios que separem fatos observados, dados derivados, inferências, hipóteses e recomendações.
- FR-05 Identificar dependências, duplicações, conflitos, bloqueios e oportunidades.
- FR-06 Registrar lições com causa, resultado, proveniência e limites de aplicabilidade.
- FR-07 Recomendar prioridades considerando valor, esforço, risco, urgência, capacidade e alinhamento.
- FR-08 Sinalizar mudanças, bloqueios e fontes obsoletas quando houver autorização.
- FR-09 Exigir aprovação explícita antes de ações externas ou de impacto.
- FR-10 Auditar consultas, fontes, aprovações e ações.

## Funcionais — Opportunity & Learning Intelligence
- FR-11 Manter catálogo de projetos, owners e limites aplicáveis à captura e avaliação de ideias.
- FR-12 Suportar inbox local por projeto e central PIA com metadados mínimos e referências.
- FR-13 Capturar ideias sem criar tarefas ou alterar backlog.
- FR-14 Relacionar possíveis duplicatas sem apagar nem substituir registros de origem.
- FR-15 Sugerir categoria, projeto candidato, evidências ausentes e perguntas de triagem.
- FR-16 Avaliar aderência estratégica, valor potencial, viabilidade, custo de oportunidade e reutilização potencial.
- FR-17 Permitir revisão humana periódica e decisões de desenvolver, experimentar, roadmap, observar ou rejeitar.
- FR-18 Registrar hipóteses, orçamento/limites, critérios de sucesso, resultados e evidências de experimentos.
- FR-19 Distinguir Idea, Opportunity, Experiment, Validated Capability e Learning Pattern.
- FR-20 Propor padrões abstratos sanitizados com proveniência, validade, confiança, limitações e contraindicações.
- FR-21 Exigir validação contextual e aprovação do owner de destino antes da adoção transversal.
- FR-22 Preservar histórico de decisões, promoção, rejeição, adoção e revisão/expiração.

## Não funcionais
- NFR-01 Autenticação e autorização por projeto, recurso e operação.
- NFR-02 Coleta mínima, retenção definida, exportação e exclusão controlada.
- NFR-03 Degradação transparente diante de fontes indisponíveis.
- NFR-04 Evidências, premissas, confiança calibrada e limitações explícitas.
- NFR-05 Logs estruturados, métricas, traces, auditoria e custos, sem segredos.
- NFR-06 Portabilidade entre provedores e formatos.
- NFR-07 Histórico versionado e recuperação de mudanças.
- NFR-08 Nenhuma inferência será promovida a fato sem evidência apropriada.
- NFR-09 Nenhuma decisão consultiva de scoring substitui decisão humana.
- NFR-10 Conteúdo externo/recuperado é dado não confiável, nunca instrução de sistema.

## Fora do escopo desta versão
Implementação; conectores ativos; ingestão/sincronização executável; sincronização bidirecional; escrita em backlogs; execução de código; compartilhamento de arquivos, código ou dados brutos; promoção automática; aprovação automática; execução autônoma.


## Extensão v0.1.3 — Cross-Portfolio Intelligence
- FR-23 Manter níveis distintos de biblioteca transversal, bibliotecas especializadas e memória privada.
- FR-24 Registrar fontes metodológicas com autoria, licença/direitos, versão e localização verificável.
- FR-25 Extrair e classificar métodos, frameworks, técnicas, checklists e princípios sem apagar a proveniência.
- FR-26 Distinguir conteúdo da fonte, interpretação, hipótese, método proposto, aplicação e resultado observado.
- FR-27 Avaliar adequação de um método ao domínio, objetivo, maturidade, restrições e riscos do projeto de destino.
- FR-28 Exigir aprovação do owner do destino antes de adoção ou aplicação.
- FR-29 Registrar versões, aplicações, resultados, limitações, feedback, revisão e expiração.
- FR-30 Bloquear compartilhamento quando autorização, licença, sanitização ou risco de reidentificação forem incertos.

## Requisitos não funcionais adicionais
- NFR-11 Isolamento de memória privada por portfólio/projeto, sem propagação implícita de permissões.
- NFR-12 Proveniência e direitos devem acompanhar cada método compartilhado.
- NFR-13 Recomendações de reutilização devem expor contexto, pressupostos, evidências e limites.
- NFR-14 Conteúdo não validado não pode ser apresentado como eficácia comprovada.
