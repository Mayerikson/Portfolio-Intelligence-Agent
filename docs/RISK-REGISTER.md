# Registro Inicial de Riscos

| ID | Risco | Impacto | Tratamento |
|---|---|---|---|
| R-01 | Prompt injection em fontes | Alto | Conteúdo como dado; isolamento; testes adversariais |
| R-02 | Vazamento entre projetos | Crítico | Autorização na recuperação; testes de isolamento |
| R-03 | Memória incorreta/obsoleta | Alto | Proveniência, validade temporal e feedback |
| R-04 | Afirmações sem suporte | Alto | Citações, evals e abstenção |
| R-05 | Credenciais expostas | Crítico | Secret manager, menor privilégio e rotação |
| R-06 | Ação externa indevida | Crítico | Assisted mode, aprovação e rollback |
| R-07 | Custo/latência imprevisíveis | Médio | Orçamentos, limites e métricas |
| R-08 | Dependência de fornecedor | Médio | Abstração e testes multi-modelo |
| R-09 | Lição fora de contexto | Alto | Validade, avaliação e aprovação do owner |
| R-10 | Supply-chain maliciosa | Alto | Dependências fixadas e verificadas |

Probabilidade quantitativa e owners serão definidos no threat modeling.
