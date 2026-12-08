# Registro Consolidado de Riscos

| ID | Risco | Impacto | Tratamento de referência |
|---|---|---|---|
| R-01 | Prompt injection em fontes | Alto | Conteúdo como dado; isolamento; testes adversariais |
| R-02 | Vazamento entre projetos | Crítico | Autorização na recuperação; testes de isolamento |
| R-03 | Memória incorreta ou obsoleta | Alto | Proveniência, validade temporal e feedback |
| R-04 | Afirmações sem suporte/falsa precisão | Alto | Citações, evals, desconhecidos explícitos e abstenção |
| R-05 | Credenciais expostas | Crítico | Secret manager, menor privilégio e rotação |
| R-06 | Ação externa ou promoção indevida | Crítico | Assisted mode, gates humanos, preview e rollback |
| R-07 | Custo/latência imprevisíveis | Médio | Orçamentos, limites e métricas |
| R-08 | Dependência de fornecedor | Médio | Abstração e testes multi-modelo |
| R-09 | Lição fora de contexto | Alto | Validade, avaliação e aprovação do owner de destino |
| R-10 | Supply-chain maliciosa | Alto | Dependências fixadas e verificadas |
| R-11 | Ideias virarem interrupção | Alto | Inbox leve e revisão semanal |
| R-12 | Backlog inflado | Alto | Gates, capacidade e custo de oportunidade |
| R-13 | Reidentificação após sanitização | Alto | Revisão de sensibilidade e testes adversariais |
| R-14 | Scoring tratado como decisão automática | Alto | Explainability e decisão humana |
| R-15 | Acesso excessivo por centralização | Crítico | Metadados/referências mínimos; autorização por projeto |

Probabilidade quantitativa, owners e planos específicos serão definidos no threat modeling e na descoberta. Esta tabela não é avaliação quantitativa concluída.
