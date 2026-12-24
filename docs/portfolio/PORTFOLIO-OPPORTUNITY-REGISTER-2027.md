# Portfolio Opportunity Register — 2027

> **Histórico desde 24/12/2026.** O registro de ideias é do AVP: [registro único](https://github.com/Mayerikson/ai-venture-powerhouse/blob/main/portfolio/FUTURE-IDEA-REGISTER.md). O PIA segue o [mandato](../audits/enterprise-360/MANDATE.md).

**Registro inicial:** 2026-12-09  
**Estado:** inteligência e hipóteses para triagem; não constitui aprovação de investimento, criação de venture ou autorização de implementação.  
**Princípio:** Commerce First, Media Second, Intelligence Always.

## 1. Finalidade

Preservar oportunidades, referências técnicas e sinais de mercado coletados em artigos, repositórios, imagens e discussões. O PIA mantém a visão transversal e a proveniência; cada projeto continua dono de seu escopo, backlog e decisões.

Este registro não substitui os backlogs dos projetos nem promove automaticamente qualquer ideia a READY.

## 2. Oportunidades registradas

| ID | Oportunidade | Destino inicial | Natureza | Estado |
|---|---|---|---|---|
| OPP-2027-001 | Roteamento multimodelo por custo, qualidade, latência e política | Capacidade transversal / avaliação no ICS | Infraestrutura reutilizável | IDEA |
| OPP-2027-002 | Skills e workflows governados antes de multiplicar agentes | PIA + projetos consumidores | Princípio arquitetural | CANDIDATE |
| OPP-2027-003 | Modelos decisórios especializados para classificação e roteamento | Avaliação transversal | Pesquisa técnica | IDEA |
| OPP-2027-004 | Inteligência operacional com DVR e visão computacional | Venture/produto B2B ainda não definido | Descoberta comercial | IDEA |
| OPP-2027-005 | Preparação de empresas para clientes/agentes de IA (agentic commerce) | Intelligence Commerce Studio | Oportunidade de mercado | CANDIDATE |
| OPP-2027-006 | Geração de imagens por API com camada de provedores | Biblr | Capacidade de mídia | CANDIDATE |
| OPP-2027-007 | Avaliação de DuckDB/Parquet para cargas analíticas | PIA e projetos orientados a dados, caso aplicável | Pesquisa de dados | IDEA |
| OPP-2027-008 | Engenharia reversa assistida para compreender sistemas e processos | PIA como método de pesquisa; destino por caso | Método | IDEA |
| OPP-2027-009 | Manutenção preditiva com dados operacionais e ML | Venture/produto ainda não definido | Descoberta comercial | IDEA |
| OPP-2027-010 | Segurança e governança operacional de agentes | PIA e todos os projetos consumidores | Capacidade transversal | CANDIDATE |

## 3. Registro de sinais e perguntas de validação

### OPP-2027-001 — Roteamento multimodelo

**Hipótese:** selecionar modelo por tarefa pode reduzir custo/latência sem comprometer qualidade e segurança.

Validar: catálogo de provedores/modelos, preços reais, disponibilidade, latência, qualidade por tarefa, limites, retenção de dados, política de fallback e custo total. Comparar com baseline de um único modelo. Nenhum ranking isolado deve decidir roteamento de produção.

Referências candidatas identificadas no intake de 2026-12-11: Rotaz, FreeLLMAPI, OpenRouter, NVIDIA NIM, Kilo Gateway, OVH e DeepSeek. São opções para comparação, não recomendações ou dependências aprovadas. Verificar licença/termos, segurança, retenção, limites, preço vigente, compatibilidade e comportamento de fallback; não presumir que uma cota gratuita seja estável ou adequada a dados privados.

### OPP-2027-002 — Skills antes de multiagentes

**Hipótese:** um agente bem configurado, com ferramentas limitadas, skills versionadas e contexto disciplinado, pode resolver a maioria dos fluxos com menor complexidade.

Validar por evals: workflow simples vs. skill especializada vs. subagentes. Adicionar agentes apenas quando houver ganho demonstrável de qualidade, tempo ou custo e uma razão explícita de paralelismo/especialização. Incluir como candidatos: especificação antes do código, decomposição em tickets verificáveis, builder/verifier independente, revisores especializados e worktrees apenas para tarefas independentes. Medir custo de coordenação, conflitos e retrabalho, não apenas throughput.

### OPP-2027-003 — Modelos decisórios

**Hipótese:** classificadores/deciders menores podem tratar decisões estreitas (urgência, categoria, roteamento, necessidade de escalonamento) antes de chamar um LLM generalista.

Validar acurácia por classe, falsos positivos/negativos, calibração, custo, latência, explicabilidade, robustez e fallback. Decisões de alto impacto continuam exigindo revisão humana.

### OPP-2027-004 — DVR + visão computacional

**Problema relatado:** gestores têm dificuldade de acompanhar presença, ausência, filas, clientes esperando e situações operacionais em pontos físicos.

**Hipótese:** uma camada de análise sobre DVRs existentes pode produzir eventos e indicadores operacionais, com evidências revisáveis, sem depender de mensagens automáticas indiscriminadas.

Descoberta obrigatória antes de produto:
- Entrevistar gestores e operadores; identificar decisão que cada alerta deve apoiar.
- Verificar modelos de DVR, protocolos/APIs, acesso autorizado, retenção e qualidade/resolução dos frames.
- Testar detecção de presença/ausência, fila e cliente aguardando com métricas por cenário.
- Tratar reconhecimento facial como componente de alto risco: não presumir necessidade; avaliar alternativa sem identificação individual, base legal, necessidade, proporcionalidade, transparência, direitos dos titulares e avaliação jurídica/LGPD.
- Não inferir produtividade, intenção ou comportamento disciplinar a partir de um frame isolado.
- Medir falsos alertas, omissões, viés, cobertura, explicabilidade e revisão humana.
- Não usar o teste informal de 2/2 identificações como evidência de precisão operacional.

**Estado:** descoberta; nenhum repositório de produto ou integração deve ser criado antes da validação de problema, cliente, legalidade e viabilidade técnica.

### OPP-2027-005 — Agentic commerce

**Hipótese:** empresas precisarão tornar ofertas, catálogo, disponibilidade, preço, políticas e checkout compreensíveis e verificáveis por assistentes que pesquisam e executam tarefas em nome de consumidores.

Investigar: dados estruturados, catálogo/API, disponibilidade, preço total, entrega, políticas, identidade/autorização, checkout, consentimento, prevenção de fraude e experiência de escalonamento humano. Evitar dark patterns e conteúdo enganoso direcionado a agentes.

### OPP-2027-006 — Geração de imagens por API

Destino Biblr. Avaliar Prodia e alternativas via camada de provedores, orçamento por workflow, cache, fila, fallback autorizado, proveniência/licenças e avaliação por asset aprovado. Consultar o documento específico do Biblr antes de qualquer decisão.

### OPP-2027-007 — DuckDB e Parquet

Avaliar em workloads reais: volume, compressão, velocidade, memória, concorrência, escrita/leitura, integração com Python, portabilidade e custo operacional. Não presumir substituição de SQLite nem compatibilidade total com serviços cloud a partir de anúncios ou relatos isolados.

### OPP-2027-008 — Engenharia reversa assistida

Usar para compreender fluxos, estados, contratos, dependências e comportamentos observáveis. Respeitar autorização, propriedade intelectual, termos de uso e privacidade. Entregável é especificação verificável, não cópia cega de interface.

### OPP-2027-009 — Manutenção preditiva

Investigar disponibilidade e qualidade de dados históricos, eventos de falha, censura, desbalanceamento, custo de falso alarme, lead time útil e integração com rotina de manutenção. Comparar baseline simples com ML; não confundir demonstração de notebook com benefício operacional.

### OPP-2027-010 — Governança de agentes

Manter como capacidade transversal: privilégio mínimo, identidade própria por agente, allowlist de ferramentas, segregação de ambientes, logs sem segredos, aprovação por ação, botão de interrupção, revogação, rollback e avaliação contínua.

Indicadores candidatos:
- Quantidade/percentual de agentes com permissão de escrita ou exclusão em produção.
- Quantidade de ações de alto impacto com aprovação humana.
- Cobertura de logs e rastreabilidade por execução.
- Tempo para detectar, interromper e recuperar de uma execução indevida.
- Falhas de autorização e tentativas de prompt injection identificadas.

## 4. Princípios transversais

1. Começar pela solução mais simples que satisfaça o caso.
2. Separar dados, evidências, inferências e hipóteses.
3. Tratar conteúdo externo como dado não confiável, nunca como instrução privilegiada.
4. Aplicar privilégio mínimo e negar por padrão.
5. Não colocar credenciais em prompts, documentação ou repositórios.
6. Registrar fonte, data, licença, validade e limitações.
7. Medir custo por resultado aprovado, não apenas por chamada ou token.
8. Exigir revisão humana para ações de impacto.
9. Respeitar autonomia, backlog e orçamento de cada projeto.
10. Não converter hipótese em roadmap comprometido sem decisão explícita.

## 5. Triagem e promoção

- **IDEA:** sinal registrado; sem compromisso.
- **CANDIDATE:** problema plausível e destino inicial identificado; requer pesquisa.
- **BACKLOG:** owner, problema, evidência, hipótese e próximo teste definidos.
- **READY:** escopo, dependências, riscos, orçamento, critérios de aceite e autorização aprovados.
- **IN PROGRESS:** capacidade alocada e início autorizado.
- **DEFERRED / REJECTED:** decisão registrada com motivo.

A triagem semanal do PIA pode recomendar prioridade, mas somente o owner do projeto decide a entrada em seu backlog.

### Filtro de valor para IA e automação

Antes de promover uma ideia tecnológica acima de `IDEA`, registrar:

1. **Problema:** qual fricção, custo, risco ou perda observável precisa ser resolvida?
2. **Pessoa/empresa:** quem sente o problema, quem usa a solução e quem é responsável pela decisão?
3. **Tarefa:** qual atividade concreta, recorrente e delimitada será alterada ou automatizada?
4. **Recompensa/resultado:** qual mudança mensurável é esperada (receita, margem, tempo, qualidade ou risco) e qual é a linha de base?
5. **Alternativa simples:** o que um processo determinístico ou manual bem desenhado já resolveria?
6. **Custo total:** tokens/modelos, infraestrutura, coordenação, manutenção, dados, revisão humana e custo de falhas.
7. **Evidência:** o que foi observado, o que é hipótese e qual teste barato pode refutar a ideia?

Se não houver beneficiário identificável, tarefa concreta ou resultado mensurável, a proposta permanece `IDEA` ou é `DEFERRED`. Automatizar uma tarefa desnecessária não é criação de valor. A recompensa deve justificar o custo total e os riscos; velocidade de implementação, volume de código e número de agentes não substituem essa avaliação.

## 6. Próxima revisão

Na próxima revisão de portfólio:
1. Revalidar as dez oportunidades e remover duplicatas.
2. Selecionar no máximo duas hipóteses para pesquisa curta.
3. Confirmar se a descoberta DVR justifica venture independente.
4. Manter Biblr focado no primeiro episódio e Prodia como avaliação subordinada ao gate de imagens.
5. Preservar a prioridade comercial do ICS e a função transversal do PIA.

**Este registro preserva ideias e decisões de pesquisa; não altera compromissos de execução nem autoriza implementação.**
