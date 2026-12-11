# Modelo de Conhecimento

## Entidades
Portfolio; Project; Artifact; Decision; Evidence; Claim; Risk; Dependency; Idea; Opportunity; Experiment; ValidatedCapability; LearningPattern; Owner; SourceReference.

## Proveniência mínima
ID da fonte; projeto de origem; classificação de acesso; URI/referência; versão/commit; datas de origem e captura; autor quando conhecido; localização (linha, página, seção ou ID); método de extração; hash quando aplicável; owner responsável.

## Estados epistemológicos
- Observed: consta diretamente na fonte.
- Derived: calculado a partir de dados observados.
- Inferred: interpretação com premissas explícitas.
- Hypothesis: ainda não validada.
- Unknown: evidência insuficiente.
- Contested: fontes conflitantes ou revisão pendente.

## Estados de oportunidade
Captured; Triaged; Assessed; AwaitingDecision; ExperimentApproved; RoadmapApproved; Observing; Rejected; Archived.

## Estados de aprendizado
Draft; EvidenceReviewed; SanitizationPending; Sanitized; ApplicabilityPending; AcceptedAtDestination; RejectedAtDestination; Expired.

## Tipos de oportunidade
- Idea: hipótese ainda não avaliada.
- Opportunity: ideia triada com problema e hipótese de valor.
- Experiment: teste delimitado para reduzir incerteza.
- Validated Capability: capacidade testada com evidências, escopo e limitações.
- Learning Pattern: princípio abstrato derivado de evidências, sem conteúdo bruto.

## Qualidade e integridade
Não converter inferência em fato; preservar contradições; registrar validade temporal; preferir fonte primária; permitir reprodução por citações. Não converter ideia em capacidade validada sem experimento e evidência. Padrões reutilizados carregam contexto, limites, confiança, contraindicações e feedback.


## Extensão v0.1.3 — conhecimento metodológico transversal
Adicionar as entidades conceituais:
- **KnowledgeSource:** fonte original, autor, licença/direitos, versão, data e localização.
- **Method:** método, framework, técnica, checklist, princípio ou modelo extraído.
- **MethodVersion:** evolução versionada do método e seu histórico.
- **Domain:** domínio primário e domínios relacionados.
- **ApplicabilityAssessment:** avaliação de adequação para um portfólio/projeto de destino.
- **MethodApplication:** registro contextual de uso autorizado.
- **ApplicationOutcome:** resultado observado, evidências, limitações e feedback.

### Metadados adicionais
ID/versão; tipo; domínios; fonte e localização; autoria e licença; resumo; entradas/saídas; passos; pressupostos; pré-condições; limites; contraindicações; risco; estado epistemológico; evidência; validação; classificação de acesso; portfólios elegíveis; owner; validade e data de revisão.

### Estados sugeridos
Captured; Extracted; Classified; EvidenceReview; RightsReview; SecurityReview; ApprovedForLibrary; ContextAssessment; AwaitingDestinationOwner; AcceptedAtDestination; RejectedAtDestination; Applied; OutcomeRecorded; Expired; Deprecated.

### Regra epistemológica
Uma técnica descrita em curso ou material de referência é inicialmente uma afirmação/fonte documentada, não uma capacidade validada. A validação exige critérios, aplicação delimitada e resultados rastreáveis. Preservar divergências, incertezas e limites.
