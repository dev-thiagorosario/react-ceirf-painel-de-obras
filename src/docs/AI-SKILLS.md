# Governança de Skills de IA — Painel de Obras CEIRF

> **Aplicação:** `react-painel-de-obras` · React + TypeScript · Codex
> **Finalidade:** orientar a seleção e a utilização das skills de IA durante o desenvolvimento, evitando acionamentos redundantes, sobreposição de responsabilidades e alterações fora do escopo solicitado.
> **Referência:** Contexto-Base do Painel de Obras, especialmente as seções 6 a 12.

## 1. Regra fundamental

As seis skills disponíveis são ferramentas especializadas, não etapas obrigatórias de um pipeline. A existência de uma skill no ambiente não justifica sua utilização em uma tarefa.

O Codex **DEVE** selecionar skills conforme o objetivo específico da demanda, e **NÃO DEVE** carregar ou executar todas as seis por padrão.

- Tarefas sem decisão de design, interface ou experiência: nenhuma skill de UI/UX.
- Tarefas especializadas: uma skill principal, responsável pela decisão central.
- Tarefas multidisciplinares: skills complementares somente quando existir uma decisão distinta que a skill principal não cobre.
- Tarefas extensas: selecionar skills por etapa, não por página inteira ou por lista fixa.
- Aplicar os padrões já estabelecidos pelo projeto não exige reconsultar uma skill a cada alteração.

As instruções originais das skills instaladas devem ser consultadas quando forem selecionadas. Este documento define **quando e para quê** utilizá-las; não substitui suas instruções técnicas.

## 2. Matriz de seleção rápida

| Skill | Acionar quando a decisão principal envolver | Não acionar somente porque |
|---|---|---|
| `UI/UX Pro Max` | Usabilidade, navegação, arquitetura da informação, acessibilidade, responsividade e fluxos de interação | A tarefa envolve React ou um componente existente |
| `meng-to-ui` | Composição de página, hierarquia tipográfica, distribuição visual e direção de arte | Um texto, dado ou propriedade de componente foi alterado |
| `stageshow` | Organização modular executiva, Bento Grid pertinente, staging e demonstração visual de componentes | A página possui cards ou pertence a um dashboard |
| `solid-glass` | Linguagem de superfícies, camadas, elevação, transparência e decisões visuais do Design System | Há um modal, card ou fundo que já segue o padrão existente |
| `emil-kowalski-ui` | Motion design, transições, microinterações e feedback animado | Existe um clique, filtro ou mudança de estado sem necessidade de motion novo |
| `impeccable` | Revisão e refinamento visual, eliminação de padrões genéricos, acabamento de entregas visuais | Foi realizada uma alteração técnica sem impacto visual |

## 3. Responsabilidades e gatilhos por skill

### 3.1. `UI/UX Pro Max` — Experiência do usuário

**Responsabilidade exclusiva de referência:** definir a experiência de uso e o comportamento funcional da interface sob a perspectiva do usuário.

**Acionar quando:**

- Criar ou revisar fluxos de consulta, navegação, pesquisa, filtros ou seleção de informações.
- Decidir como organizar informações para reduzir a carga cognitiva e facilitar tarefas.
- Definir estados de interação, loading, erro, vazio e feedback funcional.
- Projetar a experiência de exploração de gráficos, tabelas ou mapa interativo.
- Resolver problemas de acessibilidade, responsividade, foco, teclado ou usabilidade.
- Avaliar alternativas de apresentação de dados sob a perspectiva de compreensão e eficiência.

**Não acionar quando:**

- A tarefa for exclusivamente visual, como corrigir espaçamentos, bordas ou sombras.
- A tarefa for exclusivamente de animação, integração REST, tipagem, refatoração interna ou correção de lógica sem impacto na experiência.
- O comportamento do componente já estiver definido e a alteração apenas reproduzir esse comportamento.

**Resultado esperado:** decisões justificadas de UX, fluxos claros, comportamento previsível, acessibilidade e eficiência de consulta.

**Limite:** define o que a interação deve fazer e por quê; não define, por padrão, a curva de animação, o tratamento das superfícies ou a direção de arte. É transversal como princípio, mas seu acionamento é condicionado a uma decisão real de UX.

### 3.2. `meng-to-ui` — Arquitetura e composição visual

**Responsabilidade exclusiva de referência:** estruturar a apresentação visual das páginas e estabelecer relações entre seus elementos.

**Acionar quando:**

- Criar a composição visual de uma página ou seção relevante.
- Reorganizar blocos, proporções, alinhamentos, densidade e hierarquia tipográfica.
- Resolver desequilíbrio visual ou falta de unidade entre páginas.
- Definir direção de arte e elementos ilustrativos, quando funcionalmente pertinentes.
- Redesenhar um layout cuja organização visual existente seja insuficiente.

**Não acionar quando:**

- A tarefa apenas acrescentar dados a um layout já estabelecido ou reutilizar componentes existentes.
- A questão for exclusivamente fluxo de navegação, animação, elevação de superfícies ou polimento localizado.
- A necessidade for apenas demonstrar componentes ou organizar uma composição modular executiva já delimitada; nesse caso, considerar `stageshow`.

**Resultado esperado:** composição coerente, hierarquia visual clara, tipografia consistente, equilíbrio e unidade institucional.

**Limite:** não deve inventar indicadores, alterar requisitos funcionais ou impor ilustrações. A composição é diferente da arquitetura de informação conduzida por `UI/UX Pro Max`: uma organiza visualmente, a outra organiza para o uso.

### 3.3. `stageshow` — Composição modular e apresentação visual

**Responsabilidade exclusiva de referência:** organizar módulos estratégicos e preparar prévias, staging ou demonstrações visuais de componentes.

**Acionar quando:**

- Avaliar uma organização modular de indicadores executivos com hierarquia entre blocos.
- Estudar um Bento Grid quando ele for pertinente à informação e à finalidade da seção.
- Preparar uma prévia visual, demonstração executiva ou documentação visual solicitada.
- Validar visualmente componentes em cenários representativos de apresentação, sem alterar regras de negócio.

**Não acionar quando:**

- A tarefa for criar qualquer card, tabela, formulário ou tela administrativa comum.
- Uma composição linear ou uma grade simples já atender à finalidade.
- O objetivo for somente melhorar o acabamento visual de elementos existentes (`impeccable`).
- A necessidade for apenas definir a composição geral da página (`meng-to-ui`).

**Resultado esperado:** composição modular adequada ao conteúdo ou prévia visual útil para avaliar e comunicar a interface.

**Limite:** Bento Grid não é requisito do sistema. Não criar ambientes de demonstração, dependências, páginas de preview ou artefatos adicionais sem necessidade dentro do escopo autorizado.

### 3.4. `solid-glass` — Superfícies e profundidade visual

**Responsabilidade exclusiva de referência:** estabelecer e manter a linguagem visual de superfícies e camadas do Design System híbrido — Flat Estrutural e Vidro Sutil.

**Acionar quando:**

- Definir ou revisar os padrões de superfícies, fundos, bordas, elevação e profundidade.
- Estabelecer relações entre conteúdo principal e elementos sobrepostos.
- Avaliar se transparência, desfoque ou efeito de vidro possui benefício real.
- Resolver inconsistências de camadas ou problemas de legibilidade decorrentes de efeitos visuais.

**Não acionar quando:**

- Um componente apenas reutilizar tokens ou estilos existentes.
- A tarefa envolver somente distribuição espacial, navegação, dados, animação ou tipografia.
- Não existir decisão relevante sobre superfícies ou profundidade.

**Resultado esperado:** superfícies consistentes, hierarquia de camadas perceptível, contraste adequado e profundidade controlada.

**Limite:** o vidro é um recurso opcional, não um estilo obrigatório para todos os componentes. Priorizar superfícies sólidas e legíveis em áreas de alta densidade informacional. Não aplicar glassmorphism indiscriminadamente nem modificar o Design System inteiro para resolver um ajuste localizado.

### 3.5. `emil-kowalski-ui` — Animações e microinterações

**Responsabilidade exclusiva de referência:** definir como a interface se move, responde e transita entre estados de forma natural.

**Acionar quando:**

- Criar ou revisar transições entre estados, abertura e fechamento animado de elementos.
- Projetar microinterações de seleção, confirmação, expansão ou feedback tátil visual.
- Definir animações de atualização de gráficos ou indicadores, quando agregarem compreensão.
- Corrigir atrasos percebidos, movimentos bruscos ou comportamentos animados inconsistentes.
- Avaliar duração, easing, interrupção e continuidade de animações, performance e movimento reduzido.

**Não acionar quando:**

- Uma ação apenas alterar estado ou consumir dados, sem introduzir comportamento animado novo.
- Uma transição existente puder ser reutilizada sem alterações.
- A tarefa for definir o fluxo de uso, o layout ou as superfícies estáticas.
- A animação tiver finalidade exclusivamente decorativa.

**Resultado esperado:** feedback imediato, movimento com propósito, continuidade visual, performance e respeito a `prefers-reduced-motion`.

**Limite:** não modificar a lógica de filtragem nem simular resultados da API por meio de animações. `UI/UX Pro Max` define o comportamento funcional; `emil-kowalski-ui` define o movimento quando necessário. Não instalar bibliotecas de animação automaticamente.

### 3.6. `impeccable` — Acabamento e excelência visual

**Responsabilidade exclusiva de referência:** atuar como filtro de qualidade estética, refinando a interface e eliminando padrões genéricos de design gerado por IA.

**Acionar quando:**

- Concluir a criação ou o redesign de uma tela, seção ou componente com impacto visual relevante.
- Realizar uma revisão de qualidade visual de uma entrega ou corrigir inconsistências perceptíveis.
- Refinar hierarquia, contraste, espaçamentos, alinhamento, densidade, cores semânticas e detalhes de acabamento.
- Remover excesso de decoração, gradientes sem propósito, sombras exageradas, glassmorphism excessivo ou composições genéricas.

**Não acionar quando:**

- A alteração for exclusivamente técnica ou não modificar a apresentação visual.
- A tarefa apenas reutilizar um componente aprovado, sem alteração de aparência relevante.
- A finalidade for estabelecer um fluxo de usuário, compor uma página do zero ou definir um sistema de motion; utilizar a skill responsável pela decisão.

**Resultado esperado:** interface precisa, sóbria, legível, consistente e com acabamento profissional institucional.

**Limite:** o padrão de excelência visual é obrigatório nas quatro telas. A consulta ativa à skill é obrigatória na validação de entregas visuais relevantes, não em toda alteração de código. Não transformar uma revisão estética em redesign geral ou ampliação de escopo.

## 4. Fronteiras entre skills

Quando duas skills parecerem aplicáveis, identificar qual decisão realmente precisa ser tomada:

| Decisão | Skill responsável | Complementar somente se |
|---|---|---|
| O que o usuário precisa encontrar e como acessar? | `UI/UX Pro Max` | `meng-to-ui`: a distribuição visual também precisar ser definida |
| Como organizar visualmente a página? | `meng-to-ui` | `stageshow`: existir uma necessidade concreta de composição modular executiva |
| Como organizar módulos estratégicos ou preparar uma prévia? | `stageshow` | `meng-to-ui`: houver também uma decisão de composição global |
| Como tratar fundos, camadas e elevação? | `solid-glass` | `impeccable`: houver uma revisão de acabamento mais ampla |
| O que acontece após uma interação? | `UI/UX Pro Max` | `emil-kowalski-ui`: o movimento da resposta precisar ser projetado |
| Como animar a mudança de estado? | `emil-kowalski-ui` | `UI/UX Pro Max`: o próprio fluxo funcional estiver indefinido |
| A interface está visualmente consistente e refinada? | `impeccable` | Outra skill: for identificada uma decisão especializada que ainda não foi resolvida |

O compartilhamento de temas (hierarquia, legibilidade, consistência, feedback) não é motivo suficiente para ativação simultânea. Cada skill complementar deve resolver um problema específico e independente.

## 5. Protocolo de execução para o Codex

### 5.1. Antes de iniciar uma tarefa

1. Identificar o objetivo solicitado e os arquivos ou comportamentos que podem ser afetados.
2. Consultar o contexto-base e verificar os padrões existentes relevantes.
3. Classificar a tarefa: técnica sem impacto de UI/UX, decisão especializada ou demanda multidisciplinar.
4. Selecionar nenhuma skill ou uma skill principal por decisão; justificar qualquer complementar.
5. Consultar as instruções originais somente das skills selecionadas, respeitando os mecanismos disponíveis no ambiente.

### 5.2. Durante a tarefa

- Utilizar cada skill apenas dentro de sua responsabilidade.
- Reutilizar padrões e componentes aprovados antes de propor novos.
- Não introduzir alterações laterais para satisfazer recomendações genéricas de uma skill.
- Se surgir uma decisão fora do escopo da skill principal, reavaliar a necessidade de uma complementar antes de consultá-la.
- Não ativar uma skill apenas para registrar que ela foi utilizada.
- Se uma skill necessária não estiver acessível, declarar a limitação; não simular sua execução nem consultar as demais como substitutas automáticas.

### 5.3. Ao finalizar

- Validar os requisitos solicitados e a manutenção dos padrões existentes.
- Aplicar `impeccable` na revisão de entregas com impacto visual relevante.
- Verificar acessibilidade, responsividade e performance quando afetadas, independentemente da quantidade de skills consultadas.
- Informar de forma sucinta quais skills foram efetivamente consultadas, por qual motivo e, se pertinente, quais verificações não puderam ser realizadas. Quando nenhuma for necessária, registrar isso.

Formato sugerido de registro (na resposta do Codex, não em novos arquivos a cada tarefa):

```text
Skills utilizadas: <nome ou nenhuma>
Justificativa: <decisão específica que exigiu cada skill>
Validação: <verificações realizadas e limitações relevantes>
```

## 6. Exemplos de seleção por demanda

Os exemplos abaixo são condicionais. Não constituem autorização para implementar funcionalidades, nem prescrevem layouts, bibliotecas ou componentes.

| Demanda futura | Skill principal | Complementar, se necessário |
|---|---|---|
| Definir experiência de consulta dos pleitos | `UI/UX Pro Max` | `meng-to-ui`, se houver composição visual nova |
| Compor visualmente a Visão Geral | `meng-to-ui` | `stageshow`, se uma organização modular executiva for pertinente; `impeccable` na revisão da entrega |
| Projetar uma prévia de indicadores em Bento Grid | `stageshow` | `impeccable`, se a prévia for uma entrega visual relevante |
| Definir como filtros financeiros e gráficos se relacionam | `UI/UX Pro Max` | `emil-kowalski-ui`, somente se houver motion novo a projetar |
| Animar a transição entre valores já fornecidos pela API | `emil-kowalski-ui` | Nenhuma por padrão |
| Definir a linguagem de fundos e sobreposições | `solid-glass` | `impeccable`, na revisão visual relevante |
| Melhorar a organização visual de uma tabela existente | `meng-to-ui` | `UI/UX Pro Max`, se houver problema de uso; `impeccable` na revisão relevante |
| Corrigir contraste de uma camada translúcida | `solid-glass` | `UI/UX Pro Max`, se houver decisão adicional de acessibilidade ou uso |
| Refinar o acabamento visual de uma página pronta | `impeccable` | Nenhuma por padrão |
| Corrigir a navegação por teclado do mapa | `UI/UX Pro Max` | Nenhuma por padrão |
| Implementar a comunicação REST com o Laravel | Nenhuma | Nenhuma, se não houver mudança de UI/UX |
| Corrigir tipos TypeScript, imports, testes ou configuração | Nenhuma | Nenhuma, se não houver impacto de UI/UX |
| Reutilizar um componente existente sem mudar aparência ou comportamento | Nenhuma | Nenhuma |
| Corrigir formatação monetária segundo o padrão existente | Nenhuma | Nenhuma, se não houver nova decisão de apresentação |

A mesma tela pode exigir skills diferentes em demandas distintas. Nenhuma tela tem uma combinação fixa de skills obrigatórias além da revisão estética das entregas visuais relevantes.

## 7. Prioridade em conflitos

Preservar a ordem estabelecida pelo contexto-base:

1. Integridade e clareza das informações.
2. Usabilidade e acessibilidade.
3. Performance.
4. Consistência institucional.
5. Qualidade visual.
6. Sofisticação das animações e dos efeitos.

Nenhuma recomendação de skill pode prevalecer sobre o escopo autorizado, os requisitos funcionais, a segurança ou as responsabilidades arquiteturais do projeto. Quando uma recomendação conflitar com esses requisitos, adaptar ou descartar a recomendação.

## 8. Restrições transversais

- O frontend React apresenta informações, consome a API e gerencia interações; o backend Laravel é responsável pela integração com Excel, cálculos financeiros, consolidação, regras de negócio e filtros de dados.
- Não inventar informações, classificações, valores, indicadores ou regras de negócio; ausência de valor não significa zero.
- Não expor informações sensíveis, nem utilizar dados institucionais em serviços externos sem autorização.
- Não ampliar o escopo das quatro telas nem implementar funcionalidades não solicitadas.
- Não adicionar dependências, animações decorativas, efeitos visuais ou abstrações apenas por sugestão de uma skill.
- Não fixar layouts, paletas, fontes, tipos de gráficos, componentes ou bibliotecas neste documento. Essas decisões serão tomadas nas demandas futuras autorizadas.
- Manter o código tipado, componentizado, legível, reutilizável e manutenível.

## 9. Regra final

**Utilize a menor quantidade de skills suficiente para resolver a tarefa com qualidade.**

A complementaridade das seis skills deve ocorrer ao longo do desenvolvimento do produto, e não obrigatoriamente em cada tarefa, componente ou tela. Este documento é exclusivamente uma diretriz de governança; não autoriza a criação de páginas, componentes, Design System, instalações, integrações ou alterações de código por si só.
