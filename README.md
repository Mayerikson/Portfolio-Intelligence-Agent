# Portfolio Intelligence Agent (PIA)

O PIA é o **fiscal independente do portfólio**. Ele audita, recomenda e confere correções no [AVP](https://github.com/Mayerikson/ai-venture-powerhouse), no [Biblr](https://github.com/Mayerikson/Biblr) e no [ICS](https://github.com/Mayerikson/intelligence-commerce-studio). Não decide prioridades, não executa correções e não altera os projetos auditados.

## Comece aqui

```text
Acesse https://github.com/Mayerikson/Portfolio-Intelligence-Agent.
Leia AGENTS.md e siga as regras de lá. Responda em português simples.
Meu pedido: faça o ciclo de fiscalização.
```

| Para | Leia |
|---|---|
| Entender o papel e os limites | [Mandato](docs/audits/enterprise-360/MANDATE.md) e [ADR-013](docs/decisions/ADR-013-PIA-INDEPENDENT-ASSURANCE.md) |
| Fazer uma auditoria | [Kit de auditoria](docs/audits/enterprise-360/README.md) |
| Retomar o trabalho | [Handoff](docs/project/PROJECT-HANDOFF.md) |
| Encontrar outro documento | [Índice](docs/README.md) |

Este repositório é público. Achados, relatórios preenchidos, dados pessoais, comerciais e financeiros ficam em local privado.

## Software S0–S2: preservado e congelado

O código em `apps/` e `packages/` traz login local, permissões, trilha de eventos e catálogo. Foi feito para o objetivo anterior e **não é necessário para a fiscalização**.

| Verificação | Resultado |
|---|---|
| Lint, tipos, 71 testes em memória e build | PASS no CI da `main` |
| Homologação em PostgreSQL 17 | **FAIL** em 13/12/2026, na [PR #41](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/pull/41), ainda não integrada. Detalhes no [roteiro de validação](docs/operations/VALIDATION-S0-S2.md#resultado-registrado) |
| Uso em produção | Nenhum. Não exponha à internet nem use com dados reais |

**Reabrir somente se** o registro manual de achados falhar por volume, acesso ou rastreabilidade em dois ciclos, com o caso documentado e autorização do Founder. Correções de segurança continuam permitidas. S3, conectores, agentes e painéis não estão autorizados.

## Histórico

A visão anterior, de inteligência de portfólio, oportunidades e controle de execução, está no [README de 23/12/2026](https://github.com/Mayerikson/Portfolio-Intelligence-Agent/blob/baec07f2100c032f4e55408266e9b2e1bc4b0f74/README.md), nos ADRs e em `archive/`. Prioridades, controle de execução e registro de ideias pertencem ao AVP.
