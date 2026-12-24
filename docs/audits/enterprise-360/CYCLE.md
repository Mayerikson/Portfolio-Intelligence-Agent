# Ciclo de fiscalização

A cada duas semanas, no máximo duas horas, custo zero. Se não couber, reduza o escopo e registre o que ficou de fora.

| # | Ação | Prova de que foi feita |
|---|---|---|
| 1 | Rodar `snapshot 14` | saída guardada junto do registro privado |
| 2 | Rodar `verify` no registro | cada regressão reaberta; cada defeito que sumiu, enviado para revalidação |
| 3 | Examinar as mudanças do período pelas perguntas do [mandato](MANDATE.md) | achado novo com evidência e SHA, ou nenhum |
| 4 | Revalidar o que está CORRIGIDO, por quem não corrigiu | `revalidado_por`, data e resultado preenchidos |
| 5 | Rodar `check` | saída sem erros |
| 6 | Levar **uma** decisão ao Founder | decisão e prazo no registro |

Os comandos estão em [REGISTER.md](REGISTER.md). Não há relatório de ciclo: o registro atualizado é o resultado. Se nada mudou, basta guardar a saída do passo 1.

## Fora do ciclo
- Achado crítico vai ao Founder na hora, em privado.
- O PIA recomenda e revalida; não corrige os outros projetos.
- Achado sobre o PIA é revalidado pelo Founder ou por uma sessão que não trabalhou no PIA.

## Quando parar ou mudar
Depois de três ciclos, o Founder compara as horas gastas com as decisões que mudaram por causa deles. Se nenhuma mudou, o ciclo passa a mensal ou para.

## Lembrete
Não há agendamento no GitHub. O workflow semanal foi retirado em 24/12/2026: as três revisões que ele abriu (#7, #43 e #50) ficaram sem resposta e com prioridades vencidas. Use a agenda pessoal.
