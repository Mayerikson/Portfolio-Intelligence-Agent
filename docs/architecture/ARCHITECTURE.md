# Arquitetura Integrada Proposta

**Estado: aprovada como arquitetura documental; não implementada.**

## 1. Visão geral
O PIA é um agente único com dois núcleos funcionais coordenados. Os núcleos não representam agentes autônomos separados nem exigem arquitetura multiagente distribuída. A coordenação ocorre por contratos conceituais compartilhados, estado rastreável, governança, autorização e supervisão humana.

### 1.1 Portfolio Intelligence Core
Responsável pela inteligência transversal do portfólio:
- catálogo e contexto dos projetos;
- objetivos, owners, status, capacidade e prioridades;
- artefatos e fontes autorizadas;
- decisões, evidências, claims e proveniência;
- riscos, incidentes, dependências, conflitos e bloqueios;
- memória organizacional e linha do tempo;
- relatórios executivos e recomendações de portfólio.

### 1.2 Opportunity & Learning Intelligence
Responsável pelo ciclo de oportunidades e aprendizado:
- inbox local por projeto e central consolidada PIA;
- metadados mínimos, referências e deduplicação não destrutiva;
- triagem assistida e avaliação consultiva;
- scoring explicável e custo de oportunidade;
- revisão humana periódica e destinos de decisão;
- registro de experimentos, resultados e capacidades validadas;
- abstração e sanitização de padrões;
- avaliação de aplicabilidade e feedback no projeto de destino.

## 2. Camadas transversais
1. **Fontes e conectores autorizados:** fontes explicitamente selecionadas, com escopo mínimo e revogação.
2. **Ingestão e proveniência:** origem, versão, data, localização, método de extração e classificação; normalização sem apagar a fonte original.
3. **Knowledge layer:** Portfolio, Project, Artifact, Decision, Evidence, Claim, Risk, Dependency, Idea, Opportunity, Experiment, ValidatedCapability e LearningPattern.
4. **Retrieval e resolução de contexto:** recuperação condicionada à autorização; filtros aplicados antes da disponibilização ao raciocínio.
5. **Reasoning e orquestração:** decomposição de consultas, síntese de evidências e coordenação entre os dois núcleos; não é autoridade de acesso.
6. **Policy, governance e human decision gates:** classificação de risco, permissões, aprovação contextual e registro decisório.
7. **Interfaces conceituais:** chat, relatórios, inbox e visões gerenciais; nenhuma interface é implementada nesta versão.
8. **Observability, evaluation e audit:** telemetria, proveniência, qualidade, segurança, custos e avaliação reproduzível.

## 3. Fluxos principais

### 3.1 Consulta e inteligência de portfólio
Pergunta → autenticação → resolução do escopo → recuperação autorizada → verificação de evidências → síntese → política aplicável → resposta citada com incertezas e limites.

### 3.2 Captura e avaliação de ideia
Captura local → envio de metadados mínimos/referência à central → relação de duplicatas sem apagar origem → triagem → avaliação consultiva → revisão humana → desenvolver, experimentar, roadmap, observar ou rejeitar → registro da decisão.

A captura não cria tarefa. A triagem não altera prioridade. Promoção ao backlog oficial depende do owner do projeto.

### 3.3 Experimento e capacidade validada
Hipótese → delimitação do experimento → owner/aprovação → critérios e orçamento → execução futura autorizada → resultados e evidências → avaliação → capacidade validada ou hipótese refutada/inconclusiva.

### 3.4 Aprendizado transversal
Resultado no projeto A → lição registrada na origem → evidências e validade revisadas → abstração → sanitização e verificação de sensibilidade/reidentificação → proposta de Learning Pattern → avaliação contextual no projeto B → aprovação do owner de B → adoção/rejeição e feedback.

Se não for possível sanitizar, verificar permissão ou estabelecer aplicabilidade, o compartilhamento é bloqueado.

## 4. Fronteiras e invariantes
- Permissão de um projeto não se propaga a outro.
- Visão transversal não concede acesso automático a artefatos originais.
- A central PIA mantém metadados e referências; não realiza cópia indiscriminada dos projetos.
- Cada projeto mantém seu backlog oficial e autonomia sobre prioridades.
- O modelo de IA não é fonte de verdade nem mecanismo de autorização.
- Conteúdo recuperado é dado não confiável, nunca instrução de sistema.
- Credenciais não entram em prompts, fixtures ou logs.
- O PIA recomenda e prepara; não promove, publica ou executa sem autorização específica.
- Compartilhamento bruto de código, documentos integrais, dados pessoais, dados de clientes, segredos ou prompts privados é vedado.
- Ambiguidade sobre sensibilidade, permissão ou reidentificação resulta em bloqueio.

## 5. Evolução arquitetural
A arquitetura é conceitual e não afirma que as camadas já existam como módulos independentes. Banco, busca, hospedagem, modelo, retenção, multiusuário, sincronização e contratos técnicos permanecem decisões futuras, dependentes de descoberta, threat modeling e aprovação.

## 6. Restrições da v0.1.2
Nenhum componente será codificado, nenhum conector será ativado, nenhum banco/interface/serviço será criado e nenhum backlog real será modificado nesta entrega.


## 7. Capacidade transversal — Cross-Portfolio Intelligence
A arquitetura passa a especificar três níveis de conhecimento:
1. Biblioteca transversal: métodos e padrões abstratos potencialmente reutilizáveis.
2. Bibliotecas especializadas: conhecimento organizado por domínio.
3. Memória privada: dados, fontes e decisões particulares de cada portfólio/projeto.

A biblioteca transversal não substitui as memórias privadas nem concede acesso a elas. Um método pode ser compartilhado como abstração com proveniência, sem transferir o artefato de origem. A descoberta no projeto de destino deve aplicar filtros de autorização, domínio, finalidade, evidência, validade, direitos e restrições.

### 7.1 Fluxo de reutilização
Fonte autorizada → extração → classificação → avaliação epistemológica → abstração → revisão de direitos/sensibilidade → publicação no nível adequado → descoberta no destino → avaliação contextual → aprovação do owner → aplicação futura autorizada → resultado e feedback.

### 7.2 Separação entre conhecimento e aplicação
O PIA pode recomendar que um método seja considerado; não pode presumir que ele é adequado, executar a técnica ou alterar o processo do projeto sem aprovação. Aplicações e resultados permanecem vinculados ao contexto de origem.

### 7.3 Componentes conceituais
Method/Framework Registry, Domain Knowledge Library e Cross-Portfolio Applicability Review são conceitos documentais, não módulos implementados.

## 8. Contexto institucional — AI Venture Powerhouse
A camada institucional enquadra o PIA como inteligência central de uma organização venture com modelo econômico híbrido e mercado B2B/B2C. A organização mantém ventures de marcas independentes; o PIA oferece visão consolidada somente sobre dados e referências autorizados.

A arquitetura lógica distingue: **Institutional / Strategic Core** (direção e políticas); **PIA Institutional Intelligence** (inteligência e recomendações); **Shared Capabilities** (tecnologia, IA, dados, design, mídia, growth e governança, quando formalmente disponibilizadas); e **Independent Ventures** (owners, métricas, dados e operação próprios).

Capacidades compartilhadas não implicam compartilhamento de dados, credenciais, código, clientes ou IP. Cada venture mantém memória privada por padrão. Relações de serviço, titularidade, licenças e custos exigem instrumentos próprios.

Esta seção é documental e não declara que unidades, equipes ou infraestrutura estejam implementadas.
