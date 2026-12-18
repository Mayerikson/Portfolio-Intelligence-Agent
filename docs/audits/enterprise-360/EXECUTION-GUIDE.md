# Guia de execução e rastreabilidade — Prompt Mestre V4.0
18/12/2026 | Revisão documental 3: PIA independente, inventário GitHub integral e retorno econômico | Não execução da auditoria.

## O que mudou
O V3.1 (arquivo fornecido, 3.644 palavras por wc) era forte em governança, engenharia, evidências, IA e sequência de auditoria. O V4.0 amplia seu mandato para avaliar a empresa inteira e testar inclusive a necessidade de sua estrutura atual. O Founder é autoridade final, não objeto de diagnóstico pessoal. A revisão 2 estabelece quatro frentes de trabalho autorizadas: AVP, Biblr, ICS e PIA; demais repositórios apenas para aprendizado em leitura. A auditoria original continua somente leitura e mantém seis relatórios, com anexos para evitar dezenas de entregáveis.

Alterações intencionais:
- A regra de até duas frentes do V3.1 não é perpetuada: verifica-se o WIP canônico (último estado conhecido WIP=1), sem modificar.
- Avaliar alternativas AS-IS/TO-BE e simplificar a implementação do PIA, preservando seu mandato permanente de auditoria independente da operação; mudança dessa diretriz exige nova decisão Founder.
- A autorização de análise não implica implementar nem arquivar/excluir. Checkpoints de commit/push/tag pertencem à execução posterior autorizada; checkpoints da auditoria são apenas de evidências.
- Os números históricos do Founder, cotas, preços, notas, 75 ideias e estado das PRs são pistas de investigação, não resultados já comprovados.
- Rastreabilidade técnica, produto, finanças, operações, pessoas, estratégia, continuidade, aprendizagem e FinOps passam a ter critérios integrados. Modelos não são selecionados só por nome ou esforço.
- Revisão adversarial não é auditoria externa independente se realizada pelo mesmo GPT.
- O documento isolado é suficiente para ordenar o trabalho, mas as conclusões dependem de acesso aos repositórios e outras fontes autorizadas. Não foi executado o prompt nesta revisão.

## Complemento aprovado nesta revisão
- Seção 13.1: gestão de caixa, conciliação, previsão de fluxo, teto de gastos, exposição e limites de perdas aprovados pelo Founder.
- Seção 20.1: fiscalização contínua, revisão semanal/quinzenal e fechamento gerencial mensal, revisão independente proporcional ao risco; não duplicar a revisão de portfólio nem contratar auditoria externa automaticamente.
- Seção 22.1: Inteligência de Eficiência e Ganhos Realizados, MVP por fichas e linha de base, benefício líquido, atribuição, comparabilidade e revisão; sem novo software obrigatório.
- Relatórios 1, 5 e 6 e anexos incorporam os indicadores. Relatórios e quadros em português do Brasil.
- Mantidos os 15 eixos, seis relatórios e etapas 0–6; nenhuma rotina, movimentação financeira ou implementação foi ativada.

## Complemento da revisão 2 — decisão do Founder
- PIA: auditor permanente, separado da operação, acesso somente leitura, recomenda e revalida; envia parecer ao AVP/Founder. AVP decide e coordena correções após aprovação; não altera o parecer do auditor.
- Inventário da conta GitHub própria: descobrir repositórios acessíveis e autorizados, aprender com histórico, preservar soluções/erros; nenhuma escrita ou retomada dos demais. As quatro frentes de trabalho permanecem AVP, Biblr, ICS e PIA.
- Criar futuramente no PIA, após auditoria inicial e aprovação, kit de prompts e scripts versionados, comandos Windows CMD, relatórios em português, auditoria manual integral/por projeto/incremental/quinzenal/mensal e revalidação. Homologação antes de automatizar. Propor sessões isoladas e síntese sem repetição.
- Meta de R$3 de benefício econômico por R$1 de custo total (3:1) para iniciativas comerciais, com horizonte, premissas e evidências. Receita bruta não é retorno líquido. Exceções de inovação/aprendizado exigem hipótese, teto de dinheiro/horas, prazo e stop aprovados. Capacidades internas avaliadas por benefício/risco e não receita obrigatória.
- Seções 1, 10, 13.2, 20.2, relatórios e etapas conciliam a diretriz atual; nenhuma auditoria foi iniciada, não há alteração no GitHub nem scripts implementados.

## Como usar
1. Leia o [MASTER-PROMPT](MASTER-PROMPT.md) e o [guia de sessões](SESSIONS.md); escolha GPT ou Codex, acesso GitHub autorizado e leitura exclusiva.
2. Copie o comando inicial da seção 30. A primeira execução verifica acesso e inventário; não modifica nada.
3. Avalie o checkpoint e autorize a etapa 1, posteriormente 2, 3, 4, 5 e 6. Pode autorizar uma sequência somente leitura com checkpoints expressos.
4. Preserve relatórios/checkpoints em arquivo privado; se mudar de conversa, envie o último checkpoint, relatórios relevantes e o V4.0. Autorize somente a etapa desejada.
5. Após a decisão empresarial, escolha o que promover. Não autorize genericamente a implementação do Master Action Plan sem revisar escopo, risco, custo e prioridades.

## Mapa de preservação dos 36 itens do V3.1
O texto foi reestruturado, não anexado integralmente (evita instruções contraditórias). O original permanece separado e inalterado.

| Seção V3.1 | Seção V4.0 | Preservação/evolução |
|---|---|---|
| 1 Missão | 1 | Empresa integral; quatro frentes autorizadas e inventário histórico |
| 2 Perfil | 2 | Papéis multidisciplinares e segregação |
| 3 Problema antes solução | 3, 11–13, 24 | Cliente, valor, gates |
| 4 Evidências | 5–7 | Ledger, SHA, cobertura, níveis de prova |
| 5 Método | 7, 25, 27 | Crítica independente e alternativas |
| 6 Autorização | 4, 29 | Read-only, ação separada |
| 7 Controle escopo | 4, 23–24, 29 | Critérios e WIP confirmado |
| 8 Restrições | 4, 8, 13, 18 | R$0 preferencial histórico; WIP canônico |
| 9 Escopo forense | 14, 23, 28 | Inspeção código/história/infra |
| 10 Investigação técnica | 7, 14 | Achados e severidade vs prioridade |
| 11 Segurança | 19 | Segurança, direitos, agentes |
| 12 BA/Product Discovery | 11–12 | Mercado, cliente, pagador |
| 13 Entrevistas | 12, 26 | Até 8 perguntas decisivas |
| 14 Business Case | 9, 11–13, 24 | Finanças, valor interno vs direto |
| 15 PRD | 11, 14 | Reuso e aderência |
| 16 Founder Capacity | 8, 16 | Evolução, tempo, delegação |
| 17 Stress test | 21–22 | Pré-mortem e continuidade |
| 18 Arquitetura | 10, 14 | Topologia, reuso e decisão |
| 19 DoD | 14, 29 | Aceite operacional/comercial |
| 20 Model Intelligence | 18 | Roteamento, effort e FinOps |
| 21 Benchmark & Integrity | 18 | Golden datasets, regressões e limites |
| 22 Continuous Discovery | 17–18 | Ideias, memória, reabertura |
| 23 Autoridade central | 1, 4, 23 | Reavalia AVP sem retirar autoridade Founder |
| 24 Reconciliação | 10, 17, 23 | Capacidades, evidências, sobreposição |
| 25 Fonte canônica | 6, 21, 23 | AS-IS/TO-BE, handoff |
| 26 GitHub Hygiene | 14, 23 | Proteções e divergências |
| 27 Checkpoints | 6, 21, 23, 28 | Análise vs execução aprovada |
| 28 Portfolio Assessment | 10, 22, 24, 26 | Topologia, scorecard, decisões |
| 29 Adversarial | 25 | Contraprovas e independência |
| 30 Quinzenal | 20 | Contínuo, 15 dias, trimestral, sem ativar |
| 31 Seis relatórios | 26–27 | Seis principais, anexos úteis |
| 32 Etapas | 28 | Etapas 0–6, comandos e gates |
| 33 Implantação | 29 | Autorização posterior |
| 34 Instrumentação | 18, 29 | Inventário sem construir benchmark/router |
| 35 Primeira resposta | 30 | Comando inicial, somente leitura |
| 36 Princípios | 1–5, 29–30 | Valor, segurança, simplicidade, histórico e Founder |

## Limites
Não foi feita auditoria forense, consulta atual de preços ou decisão de arquitetura, nem implementada funcionalidade. O prompt contém requisitos novos propostos, e precisa ser aprovado pelo Founder para se tornar regra. A fonte original foi lida integralmente e não alterada. Nenhuma PR foi aberta ou editada durante esta revisão.

## Kit de execução local e continuidade (revisão 3)
- [Sessões, gates e comandos](SESSIONS.md).
- [Perfil GPT](prompts/GPT.md) e [perfil Codex](prompts/CODEX.md), sete prompts por perfil.
- [Mandato do PIA](MANDATE.md), [critérios](CRITERIA.md), [plano de automação](AUTOMATION-ROADMAP.md).
- [Template de evidência](templates/EVIDENCE.md), [relatório](templates/REPORT.md), [checkpoint](templates/CHECKPOINT.md), [ficha de valor](templates/VALUE.md).
- Meta pessoal, dados financeiros reais, PII e relatórios privados nunca no repositório público.
- A direção futura não libera WIP nem muda o runtime atual.
