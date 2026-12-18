# Critérios comuns e comparáveis
Aplique em todos os pares GPT/Codex, conforme materialidade e aplicabilidade. Use a matriz completa do [Master](MASTER-PROMPT.md), seções 24–27.

| Dimensão | Evidência mínima esperada |
|---|---|
| Estratégia/produto | problema, pagador/público, PRD, objetivos, evidência de demanda/uso e escopo |
| Comercial | receita recebida/atribuída, conversão, margem, canais, custo de aquisição e teste de demanda; não inferir a partir de views |
| Financeiro | caixa reconciliado, entradas/saídas, compromissos, custo incremental, horizonte, perda, retorno 3:1 e exceção documentada |
| Jurídico/segurança | licenças, direitos, contratos, privacidade, superfícies de ataque, controles e evidência; consultar revisão humana para decisões materiais |
| Tecnologia | arquitetura, integração, testes, runtime, dependências/lockfile, versão, CI, licença, configuração segura, rollback |
| Reprodutibilidade | instruções de instalação/execução/teste, versão, ambiente, saída/erro/exit code; doc não comprova resultado |
| Operações/RH | processo, responsável, checklist/gates, documentação, handoff, delegação, filas e carga do Founder |
| IA/FinOps | benchmark por tarefa, qualidade, latência, custo por tarefa aceita, limites, drift, fallback e continuidade |
| Ideias/aprendizado | IDs e origem, duplicidade, problema, proposta, status, reabertura, causas e histórico |
| Governança | WIP, aprovação, rastreabilidade, escopo, segregação e revalidação |
| Portfólio profissional | demonstração, README, decisões, testes, instalação limpa e transferência de conhecimento |
| Valor realizado | baseline comparável, horas líquidas, efeito no caixa comprovado, qualidade e custo de manutenção |

FATO, INFERÊNCIA, NÃO VERIFICADO, RECOMENDAÇÃO não são intercambiáveis. Estados: CONFORME, PARCIAL, NÃO CONFORME, NÃO VERIFICADO, NÃO APLICÁVEL. Severidade crítica/alta/média/baixa distinta da prioridade; não desconhecido = aprovado. Pontuar apenas critérios avaliáveis, explicitar escala 0–5 e pesos/denominadores do Master; cobertura e confiança separadas. Não transformar conclusões não medidas em notas. Antes de sugerir ferramenta, verificar reuso e eliminação/simplificação/padronização. Medir antes/depois, não volume de PRs/tokens. Para direito/segurança/finanças, validar fontes pertinentes e não prometer certificação ou retorno.

Avaliar código e documentação à mesma revisão; usar evidências de execução com SHA e ambiente, distingui-las de relato. Registrar dependências ausentes/versões incompatíveis, erros recorrentes, causa e prevenção. Nenhum comando de risco, pacote, teste ativo ou cobrança sem consentimento específico.
