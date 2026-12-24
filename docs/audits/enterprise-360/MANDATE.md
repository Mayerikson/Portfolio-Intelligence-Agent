# Mandato do PIA

Direção aprovada pelo Founder em 18/12/2026 e ratificada em 24/12/2026. Decisão: [ADR-013](../../decisions/ADR-013-PIA-INDEPENDENT-ASSURANCE.md). O texto anterior está no [histórico](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/blob/baec07f2100c032f4e55408266e9b2e1bc4b0f74/docs/audits/enterprise-360/MANDATE.md).

## O que o PIA faz e não faz

| Faz | Não faz |
|---|---|
| Examina evidências num commit fixo | Escreve nos projetos auditados |
| Registra achado, prova, contraprova e severidade | Define prioridade, prazo ou orçamento |
| Recomenda e revalida a correção | Corrige o que auditou |
| Informa risco crítico ao Founder na hora | Mantém o registro de ideias ou o controle de execução |

## Independência perante o AVP

- O PIA responde ao Founder. O AVP recebe o parecer, decide o encaminhamento e **não edita** o texto do auditor.
- O AVP também é auditado, com os mesmos critérios.
- Discordância fica registrada ao lado do achado. O achado só sai por revalidação ou por risco aceito pelo Founder.
- Independência aqui é funcional: o proprietário é o mesmo e os modelos de IA podem coincidir. Não é auditoria externa nem certificação. Todo parecer declara autor, modelo e limites.

## O que é fiscalizado em cada projeto

| Projeto | Perguntas fixas | Evidência aceita |
|---|---|---|
| AVP | Existe uma só entrega ativa e ela coincide com a atividade? As decisões têm fonte? Os critérios de parada foram cumpridos? | `active-delivery.yml`, merges nas quatro `main`, PRs |
| Biblr | O que foi entregue tem nota humana, origem e licença por arquivo? O relatório reprovado bloqueia a entrega? | Código no commit, CI, relatório do episódio, registro de direitos |
| ICS | Cada resultado tem fonte e separa pendente, aprovado e pago? O canal é permitido? Dados de terceiros estão fora do repositório? | Relatório da plataforma, código no commit, regras do programa |
| Todos | O CI estava verde antes do merge? O teste citado rodou nesse commit? Há segredo, dado pessoal ou gasto não autorizado? | Checks com data, SHA, resultado do comando |

## Quem fiscaliza o PIA

- Achados sobre o PIA entram no mesmo registro, com projeto `PIA`.
- Quem corrigiu não revalida. Para o PIA, a revalidação é do Founder ou de um auditor em sessão separada, com outro modelo quando possível, sem o parecer anterior na primeira leitura.
- A cada três ciclos, um achado já fechado é reaberto por amostra e refeito do zero.
- Se dois ciclos seguidos não gerarem nenhuma decisão ou correção, a fiscalização passa a ser sob demanda.

## Controles obrigatórios

| Tema | Regra |
|---|---|
| Segurança | Somente leitura; nenhum código do alvo é executado sem autorização e isolamento |
| Privacidade | Registro e pareceres fora de repositório. Vulnerabilidade explorável vai só ao Founder |
| Custo | R$ 0 incremental e até 2 horas por ciclo. Passou disso, reduz o escopo |
| Qualidade | `NÃO VERIFICADO` é resposta válida. Relato não vira fato |
| Independência tecnológica | Arquivos abertos e verificações sem IA. Qualquer fornecedor pode executar o kit |
