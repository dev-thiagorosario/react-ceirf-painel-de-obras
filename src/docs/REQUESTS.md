# Pleitos — CEIRF

A rota `#pleitos` consulta 1.024 registros demonstrativos. A tabela permite comparar município, força, tipologia, vistoria e valor estimado. O painel vinculado à linha selecionada apresenta os 11 campos, incluindo a observação integral, os dois identificadores SEI e as situações de terreno, regularização fundiária e meio ambiente. O primeiro registro da página inicia selecionado. A identificação dos processos é textual.

A estrutura externa usa o container, as margens, a tipografia, a navegação e o fundo da Visão Geral. No desktop, a tabela e os detalhes rolam internamente. Em telas menores, os detalhes ficam abaixo da tabela e a rolagem horizontal fica restrita à tabela. A seleção via teclado leva o foco aos detalhes. O botão “Ir à linha” devolve o foco à seleção. Os destaques usam a cor institucional e também identificam a seleção pelo estado do botão. As transições respeitam a preferência por movimento reduzido.

O diálogo reúne sete filtros. Os critérios aplicados podem ser removidos individualmente, e a busca textual aceita termos com ou sem acento. Os SEIs demonstrativos usam numeração sintética. O valor estimado usa BRL, preserva o zero informado e indica ausência separadamente. Os rótulos técnicos são exibidos conforme recebidos.

## Arquivos

| Arquivo | Responsabilidade |
| --- | --- |
| `src/App.tsx` | Rota e carregamento sob demanda. |
| `RequestsPage.tsx`, `requests.css` | Composição, consulta, seleção, tela cheia e adaptação por viewport. |
| `RequestsTable.tsx` | Cabeçalho fixo, ordenação, seleção, tooltip, estados de consulta e paginação. |
| `RequestFilters.tsx` | Busca, diálogo de filtros e remoção de critérios. |
| `RequestDetails.tsx` | Consulta integral do registro selecionado e retorno de foco à linha. |
| `RequestStatus.tsx`, `RequestForce.tsx`, `requestFormats.ts` | Rótulos e ausências, brasões compartilhados e formatação. |
| `requestsSource.ts`, `useRequests.ts` | Contrato da fonte e cancelamento de consultas obsoletas. |
| `demoRequests.ts`, `demoRequestsSource.ts` | Registros fictícios e operações locais de consulta. |

Os arquivos da tela ficam em `src/features/requests/`.

## Integração pendente com o Laravel

Implementar um adaptador de `RequestsSource.load(query, signal)` quando o contrato de transporte estiver disponível. O adaptador deverá encaminhar busca, filtros, ordenação e paginação e retornar a página solicitada, a contagem total filtrada e o catálogo dos sete filtros. A chave do pleito precisa ser estável para preservar a referência à linha selecionada. O contrato interno usa páginas começando em 1 e permite que a fonte determine a ordem inicial.

Confirmar os nomes dos campos, as siglas e os rótulos técnicos com a CEIRF. Preservar os rótulos da fonte após a adaptação. Tratar campos vazios como `null`, usar `0` apenas quando a fonte informar zero e adaptar o valor estimado para reais com centavos no limite da integração. A disponibilidade de relatórios e endereços SEI depende do contrato oficial.

## Skills aplicadas

- `design-first-ui-prompting` e `ui-ux-pro-max` orientaram a comparação em tabela, o detalhe contextual e a consulta por teclado.
- `design-system`, `brand` e `ui-styling` orientaram dimensões, brasões, superfícies e estados dos controles.
- `emil-design-eng`, `fix-layout-shift` e `animation-performance` orientaram transições curtas e a estabilidade da área de consulta.
- `impeccable`, `break-ui` e `iterate-until-verified` orientaram a revisão das capturas e a verificação com textos longos, ausências e volume de registros.

## Validação

- `npm run build` passou com verificação TypeScript e build Vite. `npm run lint` passou.
- No Chromium headless, as dimensões externas e os espaçamentos coincidiram com a Visão Geral em 1920 × 1080, 1600 × 900, 1440 × 900 e 1366 × 768. Nessas resoluções, a página coube na viewport e as cinco colunas couberam na área da tabela. A validação em 1024 × 768, 390 × 844 e 320 × 800 confirmou adaptação, rolagem local e cabeçalho fixo.
- Foram exercitados os 11 campos, os sete filtros, a busca por município sem acento e por SEI, a consulta vazia, a ordenação monetária, a paginação, a ausência de valores, a seleção com retorno de foco, a tela cheia e a preferência por movimento reduzido. A simulação de falha validou carregamento, erro e nova tentativa.
- A fonte demonstrativa ordenou 1.024 registros e retornou 24 linhas por página. A média local em 50 consultas foi de aproximadamente 0,2 ms para a operação em memória. A medição cobre a fonte demonstrativa. A latência do Laravel, leitores de tela e aparelhos físicos aguardam verificação.
