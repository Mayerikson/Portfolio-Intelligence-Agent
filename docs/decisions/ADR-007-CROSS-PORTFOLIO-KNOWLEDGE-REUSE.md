# ADR-007 — Cross-Portfolio Knowledge Reuse
**Estado:** Aceito como princípio arquitetural documental. **Versão:** v0.1.3. **Implementação:** não autorizada.

## Contexto
O PIA recebe fontes e aprendizados de múltiplos portfólios. Métodos e padrões generalizáveis podem reduzir retrabalho e melhorar a qualidade das recomendações, mas o compartilhamento irrestrito cria riscos de vazamento, aplicação fora de contexto, perda de proveniência e violação de direitos.

## Decisão
Adotar três níveis de conhecimento: biblioteca transversal, bibliotecas especializadas por domínio e memória privada por portfólio/projeto. O conhecimento abstrato poderá ser descoberto por outros portfólios quando autorizado e pertinente. Dados privados, fontes brutas e artefatos não serão compartilhados automaticamente.

A reutilização exige proveniência, classificação, avaliação de evidências, revisão de sensibilidade e direitos, adequação contextual e aprovação do owner do destino.

## Consequências
- O conhecimento generalizável poderá ser registrado uma vez e referenciado por vários domínios.
- A aplicação de um método será contextual, não universal.
- As memórias privadas permanecem isoladas.
- Métodos e padrões poderão ser rejeitados, revistos ou expirados.
- O PIA deverá registrar resultados e limitações das aplicações.

## Alternativas rejeitadas
- Uma única memória global sem fronteiras: risco excessivo de vazamento e confusão de contexto.
- Cópias independentes por projeto: duplicação, divergência e retrabalho.
- Compartilhamento automático de todo conteúdo: incompatível com governança, privacidade e direitos.

## Limites
A decisão não autoriza implementação, sincronização, ingestão automática, compartilhamento bruto ou adoção automática.
