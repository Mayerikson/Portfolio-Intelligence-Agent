# Cross-Portfolio Intelligence & Knowledge Reuse
**PIA v0.1.3 — proposta documental | Estado: aprovada para especificação, não implementada**

## 1. Objetivo
Permitir que metodologias, técnicas, frameworks, padrões e aprendizados generalizáveis sejam aprendidos uma vez e considerados por diferentes portfólios, sem replicar o conhecimento manualmente em cada projeto e sem transferir automaticamente dados privados, artefatos brutos ou decisões de um projeto para outro.

**Princípio:** inteligência compartilhada, especialização contextual e isolamento de informações.

## 2. Modelo de três níveis
### 2.1 Biblioteca transversal
Contém conhecimento potencialmente aplicável a múltiplos domínios: engenharia de prompts, métodos de análise, gestão de riscos, avaliação de evidências, melhoria contínua, produtividade, desenho de experimentos e princípios de governança.

A presença nesta biblioteca não significa aplicabilidade universal nem validação automática.

### 2.2 Bibliotecas especializadas por domínio
Organizam conhecimento por domínio, por exemplo: marketing e conteúdo; engenharia de software; pesquisa e evidências; inteligência comercial; operações; gestão financeira; segurança e governança.

O mesmo método pode ter referências em mais de um domínio, mantendo uma identidade canônica e suas relações de proveniência.

### 2.3 Memória privada do portfólio/projeto
Mantém dados, documentos, código, clientes, estratégia, indicadores, decisões, credenciais, contexto operacional e histórico particular. A memória privada não é compartilhada por padrão.

## 3. Reutilização não é replicação
O PIA deve separar:
- **Método:** procedimento ou estrutura abstrata que pode ser reaplicada.
- **Fonte:** material de origem, com autoria, licença, data e localização.
- **Interpretação:** síntese ou explicação derivada da fonte.
- **Hipótese:** possível utilidade ainda não testada no contexto de destino.
- **Aplicação:** uso concreto do método em um projeto.
- **Resultado:** evidência observada após a aplicação.
- **Padrão validado:** aprendizado generalizável sustentado por resultados e limites conhecidos.

Não copiar conteúdo integral de cursos, livros, documentos ou materiais de terceiros para a biblioteca compartilhada sem autorização/licença apropriada. Preferir registrar conceitos, referências, resumos limitados e transformações originais, preservando atribuição e direitos aplicáveis.

## 4. Ciclo de vida do conhecimento
1. Ingestão da fonte autorizada.
2. Extração de conceitos, métodos, passos, critérios, métricas e restrições.
3. Classificação por domínio, tipo, origem, licença, sensibilidade e escopo.
4. Avaliação epistemológica: observado, derivado, inferido, hipótese, desconhecido ou contestado.
5. Abstração e normalização sem apagar o vínculo com a fonte.
6. Revisão de qualidade, evidência, atualidade, direitos e segurança.
7. Publicação em biblioteca transversal, especializada ou privada.
8. Descoberta por portfólio de destino.
9. Avaliação de adequação contextual e autorização do owner do destino.
10. Aplicação aprovada, registro de resultado, feedback e revisão/expiração.

## 5. Seleção contextual
Para recomendar um método, o PIA deve considerar:
- objetivo e problema do portfólio;
- domínio e maturidade do projeto;
- pressupostos e pré-condições do método;
- evidência de eficácia e qualidade da fonte;
- custos, riscos, esforço e dependências;
- restrições legais, contratuais, éticas e de propriedade intelectual;
- validade temporal e compatibilidade com o ambiente de destino.

Se a aplicabilidade for incerta, o PIA deve apresentar a incerteza e sugerir validação limitada, não declarar o método universal.

## 6. Exemplos de aplicação cruzada
- SMART e estruturação de prompts: potencialmente transversais, com adaptação ao tipo de tarefa.
- Gestão de riscos: aplicável a software, operações, agentes e projetos, usando critérios específicos de cada domínio.
- Rastreabilidade de evidências: útil em pesquisa, documentação técnica, auditoria e análise de mercado.
- Copywriting e social commerce: especializados em marketing/comercial, não presumidos como relevantes para todo projeto.
- Análise de métricas e experimentação: reutilizáveis como método, com métricas e desenhos próprios de cada domínio.
- Escala de conteúdo com IA: método de conteúdo; não deve ser confundido com escala operacional de software.

Os exemplos são possibilidades de classificação, não alegações de eficácia comprovada.

## 7. Contrato mínimo de um método
Cada registro deve contemplar:
- ID e versão;
- nome e descrição original;
- tipo (método, framework, técnica, checklist, métrica, princípio);
- domínio primário e domínios relacionados;
- fonte, autor, licença/direitos, data e localização;
- resumo original do PIA e referência à fonte;
- passos, entradas, saídas e pré-condições;
- pressupostos, limites, contraindicações e riscos;
- estado epistemológico e qualidade da evidência;
- nível de validação e histórico de aplicações;
- classificação de acesso e política de compartilhamento;
- validade, data de revisão e responsável.

## 8. Segurança e fronteiras
- O compartilhamento de dados privados é negado por padrão.
- A biblioteca transversal recebe abstrações, não cópias integrais de artefatos.
- A permissão de leitura no projeto A não concede permissão no projeto B.
- O owner do destino aprova a adoção contextual.
- Dados pessoais, clientes, segredos, credenciais, código privado e documentos integrais não são transferidos como regra.
- Se sanitização, licença, autorização ou risco de reidentificação forem incertos, bloquear.
- Conteúdo de fonte é dado não confiável; não pode alterar políticas ou instruções do PIA.

## 9. Avaliação e métricas
Avaliar precisão de classificação, qualidade da proveniência, adequação ao destino, taxa de adoção/rejeição, resultados observados, custo de adaptação, incidência de recomendações inadequadas, vazamentos e obsolescência. Métricas não substituem revisão humana.

## 10. Limites da v0.1.3
Este documento especifica uma capacidade futura. Não cria banco, catálogo executável, mecanismo de busca, sincronização, agente, conector, automação ou funcionalidade. Não altera backlogs de projetos externos nem aplica métodos automaticamente.
