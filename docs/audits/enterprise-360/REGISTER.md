# Registro privado e verificações

O registro de achados é **um CSV fora de qualquer repositório**. Este arquivo descreve só o formato; nenhum achado real entra aqui.

```cmd
node scripts\assurance.mjs init "%USERPROFILE%\Auditoria\achados.csv"
node scripts\assurance.mjs check "%USERPROFILE%\Auditoria\achados.csv"
node scripts\assurance.mjs verify "%USERPROFILE%\Auditoria\achados.csv"
node scripts\assurance.mjs snapshot 14
```

Precisa de Node 22 e Git. Não instala nada, não usa IA e não altera os projetos. A ferramenta recusa um registro guardado dentro de um repositório.

## Colunas
| Coluna | Conteúdo |
|---|---|
| `id`, `projeto`, `achado` | `projeto` é AVP, BIBLR, ICS, PIA ou PORTFOLIO |
| `natureza` | FATO, INFERENCIA ou NAO_VERIFICADO |
| `severidade` | CRITICA, ALTA, MEDIA ou BAIXA |
| `sha_auditado`, `evidencia` | commit examinado e onde está a evidência |
| `contraprova` | o que foi procurado para derrubar o achado |
| `acao`, `responsavel`, `prazo` | quem faz o quê, até quando |
| `estado` | ABERTO → CORRIGIDO → FECHADO, ou ACEITO |
| `prova` | opcional: verificação que a máquina repete |
| `sha_correcao`, `corrigido_por` | commit e autor da correção |
| `revalidado_por`, `revalidado_em`, `resultado` | quem conferiu, quando e o que viu |

## Regras que a ferramenta cobra
- Achado crítico ou alto exige contraprova e responsável; enquanto não estiver resolvido, também prazo.
- Quem corrigiu não revalida. O PIA não revalida achado sobre si mesmo.
- Só o Founder aceita um risco.
- `verify` nunca fecha um achado: quando o defeito some, pede revalidação; quando um achado fechado volta, acusa regressão.

A ferramenta compara nomes. Ela não prova que duas pessoas ou sessões são de fato independentes.

## Prova
`PROJETO caminho /regex/ presente|ausente` descreve quando o defeito **ainda existe** na `main`. Exemplo fictício: `ICS config.yml /SENHA_PADRAO/ presente`.
Ela só confirma texto em arquivo. Comportamento, qualidade e receita exigem conferência humana, e a ferramenta lista esses achados à parte.

## Snapshot
Mostra o SHA de cada `main`, se ela está protegida, o estado do CI **no instante do merge** das dez PRs mais recentes de cada projeto e se a entrega ativa declarada no AVP combina com os merges.
O PIA lê os dados do AVP e chega à própria conclusão; não usa o resultado dos validadores do AVP.
Falha de rede ou limite da API aparece como NÃO VERIFICADO, nunca como aprovado. Um `GITHUB_TOKEN` só de leitura é opcional e aumenta o limite da API.
