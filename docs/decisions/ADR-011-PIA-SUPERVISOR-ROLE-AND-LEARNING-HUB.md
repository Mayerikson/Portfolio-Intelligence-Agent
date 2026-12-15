# ADR-011 — PIA como supervisor de inteligência e aprendizado do portfólio

**Estado:** Proposto — decisão do owner registrada em 2026-12-11; passa a Aceito com o merge do owner.  
**Data:** 2026-12-11  
**Relacionados:** ADR-002 (autonomia assistida), ADR-003 (identidade independente), ADR-006 (aprendizado sanitizado), ADR-007 (reuso de conhecimento entre portfólios), ADR-008 (ciclo de vida do conhecimento de método), ADR-009 (fundação técnica), ADR-010 (identidade e sessão).  
**Referências externas (repositório ai-venture-powerhouse):** carta do AVC (`coordinator/COORDINATOR-CHARTER.md`), topologia de agentes (`coordinator/AGENT-TOPOLOGY.md`), registro `agent-registry/PIA-SUPERVISOR.md`, ADR-0001 (AVC coordenador central independente) e ADR-0003 (autonomia limitada com aprovação por exceção).

## Contexto
O owner descreveu o PIA como um agente que também atua em novos negócios, reporta ao AI Venture Powerhouse, aprende com o que deu certo e errado e leva esse aprendizado às demais empresas (Intelligence Commerce Studio e Biblr), podendo conversar com elas e com terceiros.

Duas leituras foram avaliadas: (A) o PIA como supervisor que reporta ao AVC; (B) o PIA como coordenador do portfólio. A documentação vigente do Powerhouse define o AVC como coordenador institucional independente, não subordinado ao PIA, e o PIA como supervisor local do próprio roadmap.

## Decisão
O owner decidiu **manter o PIA como supervisor**, reportando ao AVC.

1. **Posição institucional.** O PIA é o supervisor da venture PIA no registro do Powerhouse. Reporta ao AVC. O AVC permanece independente e não é subordinado ao PIA. O PIA não coordena o AVC nem supervisiona a execução do Biblr ou do ICS, que mantêm autoridade local. Se o AVC estiver indisponível, o PIA não assume a autoridade dele.
2. **Papel ampliado dentro dessa posição.** O PIA é o hub de inteligência e aprendizado do portfólio, com duas capacidades já previstas: Portfolio Intelligence Core (incluindo o Portfolio Execution Control) e Opportunity & Learning Intelligence (captura, triagem e avaliação consultiva de novos negócios). Entrega ao AVC: status, evidências com proveniência, lições aprendidas, oportunidades recomendadas, riscos, custos e decisões necessárias.
3. **Fontes de aprendizado.**
   - Histórico do GitHub e resultados registrados de experimentos.
   - Eventos de sistema das ventures, publicados como **eventos estruturados** com esquema validado e sem segredos, pela camada de comunicação do Powerhouse. O PIA não lê arquivos de log brutos nem credenciais.
   - Técnicas e métodos validados, mantidos em biblioteca com proveniência e direitos, conforme ADR-008.
4. **Reuso entre empresas.** Somente abstrações sanitizadas, com proveniência e validação contextual, conforme ADR-006 e ADR-007. O PIA propõe; o owner da venture de destino aprova. Dados brutos de uma venture não são transferidos para outra.
5. **Qualidade dos relatórios.** Separar fato observado, afirmação do supervisor, inferência e recomendação. Nenhum status, esforço ou resultado é inferido apenas do volume de commits. Dado ausente ou desatualizado é marcado como `NOT_VERIFIED`.
6. **Comunicação.**
   - Entre agentes das ventures: por contrato do Powerhouse, dentro de um grant escrito, com identidade, ID de correlação e auditoria.
   - Com terceiros (clientes, parceiros): o PIA prepara rascunhos e propostas. O envio exige aprovação humana explícita por ação, ou por classe de ação coberta por um grant aprovado. O PIA nunca se autoaprova, e silêncio ou aprovação passada não valem como autorização.
7. **Prioridades das ventures.** Novas frentes de negócio não interrompem as faixas protegidas do portfólio (ICS como prioridade comercial; Biblr com escopo congelado até o primeiro episódio) sem decisão explícita do owner e registro do trade-off. A decisão sobre qualquer novo negócio é sempre humana.

## Limites
- Acesso somente leitura às ventures; sem escrita em repositórios, backlogs ou sistemas externos.
- Sem publicação, gasto, compra ou compromisso financeiro.
- Segredos fora de prompts, logs, fixtures e repositórios.
- Este ADR registra papel e fronteiras. **Não autoriza implementação**, conectores privados nem novas permissões.

## Alternativas rejeitadas
- **PIA como coordenador do portfólio:** exigiria alterar a carta e o ADR-0001 do Powerhouse e concentraria avaliação, recomendação e coordenação no mesmo agente, enfraquecendo a separação de funções.
- **PIA como supervisor-chefe com autoridade sobre os demais supervisores:** conflita com a autonomia local de execução do Biblr e do ICS.

## Consequências
- Positivas: papel claro e compatível com o Powerhouse; aprendizado centralizado sem dissolver as fronteiras entre ventures; decisões sensíveis permanecem humanas.
- Riscos: crescimento de escopo (baseline de 3 h semanais do PIA); conflito de interesse ao avaliar oportunidades que o próprio PIA propõe; dependência de um AVC cujo runtime ainda não existe.
- Mitigações: priorização pelo plano de execução; decisão humana em toda oportunidade; PIA operando de forma autônoma e somente leitura até o AVC existir.

## Trabalho derivado (cada item exige issue e aprovação próprias)
1. Concluir S1 (identidade, policy, auditoria) e S2 (catálogo), pré-requisitos de qualquer acesso a dados das ventures.
2. Contrato de eventos entre ventures e PIA (esquema, classificação, sanitização).
3. Conector GitHub somente leitura e armazenamento de evidências.
4. Biblioteca de lições e técnicas com proveniência.
5. Fluxo de rascunhos para contato externo com aprovação humana.
6. Atualizar a entrada `PIA-SUPERVISOR.md` no repositório do Powerhouse para refletir este papel.

## Questões abertas
- Formato e cadência do contrato de eventos.
- Quais eventos de sistema de cada venture entram no escopo inicial.
- Quais classes de ação externa, se alguma, poderão ter grant permanente.

## Aprovação
- [ ] Aprovado pelo owner (@Mayerikson) em: ____/____/______
