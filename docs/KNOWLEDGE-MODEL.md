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
