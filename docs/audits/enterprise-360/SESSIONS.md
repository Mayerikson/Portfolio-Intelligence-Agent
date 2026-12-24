# Como executar — manual, GPT ou Codex

> **Histórico desde 24/12/2026.** Substituído pelo [guia V5](EXECUTION-GUIDE-V5.md); para a rotina, use o [ciclo](CYCLE.md).

Aguardar término da entrega vigente e autorização do Founder. Não há cron ou data de início automática. Use os mesmos critérios e baseline para todas as sessões.

## Etapa 0 — única abertura
Cole: "Leia MASTER-PROMPT.md e CRITERIA.md no PIA, EXECUTAR ETAPA 0 — SOMENTE LEITURA. Verifique a política do AVP, WIP, autorização e acesso aos quatro projetos; inventarie repositórios próprios autorizados; fixe SHA por repo, data/hora, branches/PRs/issues e status de acesso. Entregue manifest de baseline, evidências, checkpoint e pare."
O histórico de PR/issues pode mudar sem alterar SHA: registrar instante da observação e delta. Não presumir suspensão da entrega atual, nem ler credenciais. Se houver alterações locais não disponíveis, NÃO VERIFICADO. Não faça push/pull/reset nos alvos. Se o Founder atualizar durante a auditoria, preserve snapshots e faça revisão de delta separada.

## Sessões numeradas
| Sessão | GPT | Codex | Entrada | Saída/etapa |
|---|---|---|---|---|
| 1 AVP | [01](prompts/gpt/01-avp.md) | [01](prompts/codex/01-avp.md) | baseline | R1 |
| 2 Biblr | [02](prompts/gpt/02-biblr.md) | [02](prompts/codex/02-biblr.md) | baseline | R2 |
| 3 ICS | [03](prompts/gpt/03-ics.md) | [03](prompts/codex/03-ics.md) | baseline | R3 |
| 4 PIA | [04](prompts/gpt/04-pia.md) | [04](prompts/codex/04-pia.md) | baseline | R4, revisão independente da operação |
| 5 Histórico GitHub | [05](prompts/gpt/05-github.md) | [05](prompts/codex/05-github.md) | inventário | Anexo A (aprendizado) |
| 6 Empresa e inovação | [06](prompts/gpt/06-enterprise.md) | [06](prompts/codex/06-enterprise.md) | R1–R4 e A, ideias AVP, dados autorizados | insumos R5 |
| 7 Consolidação adversarial | [07](prompts/gpt/07-consolidation.md) | [07](prompts/codex/07-consolidation.md) | R1–R4, A, insumos e checkpoints | R5, depois R6 com gate Founder |

Sessões 1–5 podem ser abertas separadamente após aprovação da baseline comum, respeitando recursos e WIP; não são sete entregas de desenvolvimento. Sessões 6 e 7 dependem do material anterior. O Prompt Mestre define seis relatórios principais, não sete. Não execute duplicado por usar dois modelos: selecione um por sessão ou use outro como contraprova amostral. Nenhuma sessão implementa correção; autorização de auditoria não é autorização de escrita.

## Comandos de referência Windows CMD (somente leitura)
Executar apenas se Git/GitHub CLI estiverem disponíveis, autorizado no repo correto. Não imprimir credenciais. A instalação/configuração é responsabilidade do operador; não executar código do alvo.
```cmd
git status --short --branch
git rev-parse HEAD
git log -10 --oneline
git branch -vv
git ls-remote --heads origin
gh repo list Mayerikson --limit 100 --json nameWithOwner,isArchived,isFork,visibility,defaultBranchRef
gh repo view Mayerikson/Portfolio-Intelligence-Agent --json nameWithOwner,defaultBranchRef,visibility
gh pr list --repo Mayerikson/Portfolio-Intelligence-Agent --state all --limit 100
gh issue list --repo Mayerikson/Portfolio-Intelligence-Agent --state all --limit 100
gh run list --repo Mayerikson/Portfolio-Intelligence-Agent --limit 20
```
Os limites são amostras; paginar para cobertura, registrar erros/ausência de acesso, filtrar apenas repositórios próprios autorizados. Substituir repo pelo alvo do manifesto. Git remoto e local não são necessariamente iguais. Retomar com checkpoint, não recomeçar. Comandos de instalação/testes só numa fase isolada autorizada; sem executar workflows, pentest ativo ou testes destrutivos.

## Retomada
"Retome [sessão/etapa] a partir de [checkpoint privado]. Confirme baseline, delta e última ação, leia evidências registradas, não repita o já verificado, respeite escopo e execute somente [próxima ação]. Entregue checkpoint atualizado."
