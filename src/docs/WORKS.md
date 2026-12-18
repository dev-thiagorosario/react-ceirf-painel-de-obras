# Obras — CEIRF

A rota `#obras` consulta a API de obras. Busca, filtros, ordenação e paginação consultam a mesma fonte. Selecionar um município no mapa aplica o filtro de município e preserva os demais filtros. Selecionar uma linha mostra a obra e seu município no mapa sem reduzir o conjunto consultado. Remover uma seleção de linha preserva qualquer filtro territorial ainda ativo.

## Interface e arquitetura

| Arquivo | Responsabilidade |
| --- | --- |
| `src/App.tsx` | Roteamento por fragmento, carregamento sob demanda e foco ao navegar. |
| `src/features/works/WorksPage.tsx` | Composição do painel e estado compartilhado da consulta e da seleção. |
| `WorkFilters.tsx` | Busca, diálogo com seis filtros e remoção individual dos critérios. |
| `WorksTable.tsx` | Nove campos, cabeçalho fixo, ordenação, seleção, paginação e estados da consulta. |
| `TerritoryMap.tsx`, `useMunicipalities.ts` | Malha vetorial, navegação, destaques, detalhes territoriais e recuperação de falhas da malha. |
| `WorkForce.tsx` | Brasões, siglas e nomes com a identidade usada em Indicadores e Investimentos. |
| `works.css` | Composição responsiva e estados visuais da tela. |
| `worksSource.ts`, `useWorks.ts` | Contrato da fonte e cancelamento de consultas obsoletas. |
| `apiWorksSource.ts` | Adaptação da resposta paginada do Laravel. |
| `public/territorio/bahia-ibge.json` | Limites municipais e nomes oficiais, preparados para SVG. |

A tela usa os mesmos limites de largura, margens e espaçamento externo da Visão Geral. Em desktop, a tabela ocupa a maior parte da área de trabalho, com rolagem própria. Em telas estreitas, mapa e tabela se empilham e a tabela oferece rolagem horizontal. A malha azul diferencia municípios com obras em verde e realça a seleção em dourado. A interface reaproveita a tipografia, o fundo animado, a navegação, os brasões e o formatador monetário do painel. O mapa é desenhado em SVG com React e CSS. Nenhuma dependência foi adicionada.

## Origem territorial

A [API de Malhas do IBGE](https://servicodados.ibge.gov.br/api/v2/malhas/29?resolucao=5&formato=application/vnd.geo+json&qualidade=minimum) forneceu os polígonos simplificados dos 417 municípios. Os nomes foram associados por código de sete dígitos com a [API de Localidades do IBGE](https://servicodados.ibge.gov.br/api/v1/localidades/estados/29/municipios). O ativo local armazena os anéis como caminhos SVG com projeção equiretangular no paralelo 13° S e precisão de 0,1 unidade SVG. Os centroides da própria malha servem para centralizar a câmera no município. A consulta representa a escala municipal e a malha simplificada perde detalhe em ampliações.

## Integração com Laravel

A rota `GET /api/web/build-panel/works` aceita `stage`, `contract`, `municipality`, `territory`, `force` e `build_status`. O mapa relaciona os nomes municipais normalizados a `municipalities[].total_works`. A resposta não expõe ID único, código IBGE, etapa ou território por obra. A chave da linha combina item, município, força, contrato, SEI e ocorrência na página. Não use essa chave como identificador permanente.

O cliente envia `include_filter_options=true`, `page`, `per_page`, busca por `search` após 320 ms e ordenação por `sort_by` e `sort_direction` quando selecionada. A tabela usa `pagination.total` e `pagination.last_page`. Valores monetários preservam os centavos em texto decimal e distinguem ausência de zero.

## Skills aplicadas

`design-first-ui-prompting` orientou a hierarquia da consulta. `design-system` preservou os tokens e as dimensões. `interactive-topography` orientou a leitura dos limites e o realce territorial. `ui-styling` orientou os estados dos controles e da tabela. `ui-ux-pro-max` orientou filtros, acessibilidade e responsividade. `impeccable` forneceu critérios para a revisão visual. `iterate-until-verified` orientou os cenários de teste e os ajustes após as capturas.

## Validação anterior à integração

- `npm run build` executou a verificação TypeScript e o build Vite. `npm run lint` executou o ESLint.
- Chromium headless em 1920 × 1080, 1600 × 900, 1440 × 900, 1366 × 768, 390 × 844 e 320 × 800. Nas quatro resoluções desktop a largura externa e os espaçamentos medidos coincidiram com a Visão Geral. As nove colunas couberam sem rolagem horizontal, e a rolagem interna da tabela preservou a altura do mapa.
- Foram verificados os seis filtros, a busca sem resultado, a remoção de filtros, a seleção bidirecional entre mapa e registros, o tooltip territorial, zoom, arraste, restauração da vista, a ordenação numérica, a paginação, tela cheia e a preferência por movimento reduzido. Uma falha simulada verificou o carregamento, a mensagem de erro e a nova tentativa.
- O teste de volume injetou 12 mil registros sintéticos em memória. A consulta local ordenada levou cerca de 12 ms em uma execução e a tabela manteve 24 linhas renderizadas. A latência do Laravel e o desempenho em aparelhos físicos permanecem por medir. Os tamanhos móveis foram emulados no Chromium.
