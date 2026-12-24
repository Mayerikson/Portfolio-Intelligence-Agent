# Guia de execução V5 — comece aqui
Leia [Master V5](MASTER-PROMPT-V5.md) e [modelo](REPORT-TEMPLATE-V5.md). Um fornecedor basta. Se o Founder pedir dois, faça uma auditoria com cada um, sem trocar resultados até fechar ambas. Mesma baseline de quatro SHAs, data de corte e critérios. Não usar Codex no GPT nem GPT no Claude. Claude Code opcional para análise local; Claude web se tiver acesso suficiente. Não presumir acesso a GitHub.
## 1. Preparação e destino
No Windows crie UMA pasta privada fora dos clones, por exemplo %USERPROFILE%\Auditoria-Enterprise-V5 (não sincronizar/publicar sem autorização). Use arquivos Markdown UTF-8. BASELINE.md contém somente refs/SHAs, data de corte, políticas, escopo, orçamento, autorizações e índice de cobertura, sem conclusões. GPT e Claude usam a mesma baseline. Se não houver acesso, fornecer arquivos específicos ou exportação autorizada; nunca senhas. Não enviar relatórios ao PIA público. Após decisão Founder, propor PR sanitizada de decisões no AVP e referência no PIA, sem vulnerabilidades ou dados comerciais privados.
## 2. Sete janelas por auditor
Abra janela 00 coordenador primeiro, depois seis janelas independentes 01–06, uma por vez (WIP de auditoria=1 por auditor; pode executar GPT inteiro antes de Claude). Volte à 00 para consolidação. Não é necessário abrir todas simultaneamente.
| Sessão | Escopo | Saída (prefixo GPT ou CLAUDE) |
|---|---|---|
| 00 | preflight e coordenação | BASELINE.md comum; checkpoint próprio |
| 01 | AVP | PREFIX-01-AVP.md |
| 02 | Biblr | PREFIX-02-BIBLR.md |
| 03 | ICS | PREFIX-03-ICS.md |
| 04 | PIA | PREFIX-04-PIA.md |
| 05 | GitHub, arquitetura, segurança transversal, pastas, duplicações, capacidades, IA e integrações | PREFIX-05-TRANSVERSAL.md |
| 06 | negócio, mercado, Founder, custos, receita, cenários e priorização | PREFIX-06-EMPRESARIAL.md |
| 00 retorno | consolidar seis relatórios | PREFIX-FINAL.md |
Com um fornecedor são 7 relatórios e BASELINE; com dois, 14 relatórios, BASELINE e COMPARACAO-FINAL.md. Achados vão para o [registro privado](REGISTER.md); checkpoints incorporados nos próprios relatórios, sem novas pastas. Cada relatório deve ser baixado se ferramenta permitir, ou copiado integralmente para arquivo no editor local. Claude Code pode gravar diretamente apenas nessa pasta autorizada. Confirmar nome, existência e conteúdo; nunca alegar gravação sem prova.
## 3. Prompt inicial GPT (janela 00)
```
Atue exclusivamente como GPT na auditoria Enterprise 360 V5. Leia integralmente https://github.com/Mayerikson/Portfolio-Intelligence-Agent/blob/main/docs/audits/enterprise-360/MASTER-PROMPT-V5.md e os arquivos EXECUTION-GUIDE-V5.md e REPORT-TEMPLATE-V5.md no mesmo diretório; se ainda não estiverem em main, use a ref da PR aprovada pelo Founder. Leia também V4 integral e reconcilie V3.1 e base original conforme links. Use GitHub autorizado em modo somente leitura; não use Codex ou Claude. Execute sessão 00: preflight, políticas AVP, quatro SHAs fixos, acessos, orçamento, WIP, matriz das dimensões V4 e distribuição de requisitos históricos. Produza BASELINE.md neutro e checkpoint GPT; pare antes de 01. Não modifique repositórios. Informe lacunas e exatamente a próxima ação.
```
## 4. Prompt inicial Claude (janela 00)
```
Atue exclusivamente como Claude na auditoria Enterprise 360 V5. Leia integralmente https://github.com/Mayerikson/Portfolio-Intelligence-Agent/blob/main/docs/audits/enterprise-360/MASTER-PROMPT-V5.md e os arquivos EXECUTION-GUIDE-V5.md e REPORT-TEMPLATE-V5.md no mesmo diretório; se necessário use ref da PR aprovada. Leia V4 integral e reconcilie V3.1 e base original. Receba BASELINE.md comum e valide os quatro SHAs, políticas, escopo, acessos e cobertura. Não leia relatórios GPT nem use GPT/Codex. Use acesso somente leitura. Se Claude Code, não execute scripts ou testes sem autorização específica; proponha comandos, efeitos e sandbox. Não altere clones, GitHub, segredos ou serviços. Produza checkpoint Claude e divergências de baseline; pare antes de 01.
```
Se Claude não consegue acessar o link, anexe os três arquivos V5 e fontes normativas necessárias. Se baseline divergir, resolva com Founder antes de comparar; não trocar SHAs silenciosamente.
## 5. Prompt reutilizável para cada nova janela 01–06
```
Auditoria Enterprise 360 V5, auditor [GPT ou CLAUDE], sessão [01–06]. Leia Master V5, guia e modelo no diretório https://github.com/Mayerikson/Portfolio-Intelligence-Agent/tree/main/docs/audits/enterprise-360 (ou ref aprovada) e BASELINE.md anexado. Execute somente o escopo desta sessão conforme tabela e cobertura atribuída. Leia seções normativas V4/históricas pertinentes, não repita a auditoria inteira. Investigue evidências no SHA fixado; não use o outro fornecedor. Somente leitura, sem gastos ou mudanças. Produza relatório PREFIX-NN-NOME.md com achados, scorecard aplicável, cobertura, evidências, contraprovas, recomendações e checkpoint. Se faltar contexto, divida a sessão em blocos e pare com checkpoint. Não declare conclusão sem cobertura explícita. Aguarde antes de outra sessão.
```
Anexe BASELINE.md em cada janela. Para 05/06 anexe resumos e IDs dos quatro relatórios do mesmo auditor; consultar detalhe apenas quando necessário. Nunca anexar resultados do outro auditor.
## 6. Retomada quando tokens acabarem
```
Retome somente a sessão indicada no checkpoint anexado, no mesmo SHA. Valide baseline, continue a partir da próxima ação, preserve IDs e não releia evidências já verificadas salvo contradição. Atualize o mesmo relatório e checkpoint. Não inicie outra sessão.
```
Meta por sessão: resumo 300–500 palavras, corpo 1500–2500 palavras quando suficiente, evidências compactas e anexos dentro do mesmo arquivo se necessário. Não truncar achados materiais para cumprir meta. Ler árvore/metadados primeiro, arquivos relevantes em lotes, excluir binários, dependências vendorizadas e gerados salvo risco. Não copiar logs inteiros; guardar referências e trechos mínimos. Limitar rodadas redundantes; medir tokens apenas se ferramenta mostrar, senão registrar desconhecido ou estimativa identificada. Antes de limite, salvar checkpoint e relatório parcial. Não exigir compra de tokens. Se teste bloqueado, registrar NÃO EXECUTADO e seguir.
## 7. Consolidação (voltar à janela 00 de cada auditor)
```
Leia BASELINE.md e meus seis relatórios [GPT ou CLAUDE] anexados. Não leia resultados do outro auditor. Consolide sem repetir toda a investigação: matriz de cobertura V4, achados deduplicados, scorecard com cobertura, mapa de capacidades, organização documental, riscos, unit economics, primeira receita, roadmap 30/60/90, uma prioridade WIP e decisões Founder. Preserve IDs e links. Gere PREFIX-FINAL.md e indique lacunas que impedem conclusão. Não implemente.
```
## 8. Comparação final (só com dois fornecedores; nova janela, após ambos fechados)
```
Compare GPT-FINAL.md e CLAUDE-FINAL.md com BASELINE.md. Confirme SHAs e critérios; examine divergências materiais consultando evidências originais ou relatórios específicos. Concordância não é prova. Classifique convergências, divergências, contraprovas e lacunas. Não faça média cega de notas. Produza COMPARACAO-FINAL.md com decisões recomendadas, gates, custos, primeira receita, roadmap e registro de decisões pendentes do Founder. Não execute mudanças.
```
## 9. Agenda sugerida
Dia 1 baseline e AVP; dias 2–3 Biblr/ICS/PIA; dia 4 transversal/empresarial; dia 5 consolidação/comparação se ambos concluídos. Ajustar à disponibilidade e limites; não sacrificar evidência. Pode fazer GPT completo e depois Claude, com checkpoints. Após aprovação, AVP decide e PIA acompanha; correções em PRs separadas com autorização e WIP vigente.