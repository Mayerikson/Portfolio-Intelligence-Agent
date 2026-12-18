# Roadmap de kit operacional futuro (não autorizado nesta PR)
1. Manual e baseline 360: prompts e templates; relatório real privado; aprovar metodologia.
2. Inventário read-only: script determinístico com paginação, repos autorizados, SHA, cobertura, output JSON sanitizado, limites tempo/custo, testes com fixtures.
3. Delta e revalidação: comparar dois SHAs/PRs, CI, docs/lockfiles, evidências e não conformidades; não confundir delta com cobertura total. Checkpoint/retomada idempotente.
4. Fiscalização quinzenal e fechamento mensal: encaminhar achados ao AVP/Founder, reconciliação de caixa com fontes autorizadas, fichas de benefícios, histórico e reincidência; sem transações ou correção autônoma.
5. Agendamento somente após homologação manual, acesso mínimo, orçamento e autorização, logs privados, falha fechada, alerta crítico e revisão humana; não duplicar weekly-portfolio-review.
6. Readequar runtime após parecer R4/R5 e decisão expressa: inventariar apps/api/src/{audit,auth,policy,catalog,tools}, apps/web, packages/contracts, migrations, workflows, docs e archive. Para cada componente classificar RETER PIA, TRANSFERIR CANDIDATO AVP/ICS/BIBLR, REUSO COMPARTILHADO CANDIDATO, CONGELAR/DESCONTINUAR CANDIDATO, NÃO VERIFICADO; mapear consumidores, direitos, dados, teste, rollback, destino aprovado e evidência. O audit trail de eventos do runtime não é prova de auditoria empresarial. Não mover pastas nem modificar arquivos nesta PR.
7. Garantir handoff, runbook, testes de regressão e revisão do próprio auditor por outro contexto; desativação/migração com histórico/backups verificáveis.

Quando autorizado, preferir os scripts e ferramentas existentes (incluindo controles AVP) antes de criar novos; não criar outro produto de governança. Frameworks, bancos, roteadores ou agentes só se benefício demonstrado. O código futuro deve ser versionado, reproduzível com Windows CMD, com permissões e custo mínimos.
