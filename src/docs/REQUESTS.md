# Pleitos — CEIRF

A rota `#pleitos` consulta a API de pleitos. A tabela permite comparar município, força, tipologia, vistoria e valor estimado. O painel vinculado à linha selecionada apresenta os 11 campos, incluindo a observação integral, os dois identificadores SEI e as situações de terreno, regularização fundiária e meio ambiente. O primeiro registro da página inicia selecionado. A identificação dos processos é textual.

A estrutura externa usa o container, as margens, a tipografia, a navegação e o fundo da Visão Geral. No desktop, a tabela e os detalhes rolam internamente. Em telas menores, os detalhes ficam abaixo da tabela e a rolagem horizontal fica restrita à tabela. A seleção via teclado leva o foco aos detalhes. O botão “Ir à linha” devolve o foco à seleção. Os destaques usam a cor institucional e também identificam a seleção pelo estado do botão. As transições respeitam a preferência por movimento reduzido.

O diálogo reúne sete filtros. Os critérios aplicados podem ser removidos individualmente, e a busca textual aceita termos com ou sem acento. O valor estimado usa BRL, preserva o zero informado e indica ausência separadamente. Os rótulos técnicos são exibidos conforme recebidos.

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
| `apiRequestsSource.ts` | Adaptação da resposta paginada do Laravel. |

Os arquivos da tela ficam em `src/features/requests/`.

## Integração com Laravel

A rota `GET /api/web/build-panel/claims` aceita `municipality`, `force`, `typology`, `inspection`, `land_status`, `land_regularization` e `environmental`. A chave vem de `sheet_row`. A classificação do pleito cabe ao servidor. O detalhe usa os campos da linha, sem consulta adicional.

O cliente envia `include_filter_options=true`, `page`, `per_page`, busca por `search` após 320 ms e ordenação por `sort_by` e `sort_direction` quando selecionada. A tabela usa `pagination.total` e `pagination.last_page`. Valores monetários preservam os centavos em texto decimal e distinguem ausência de zero.

## Skills aplicadas

- `design-first-ui-prompting` e `ui-ux-pro-max` orientaram a comparação em tabela, o detalhe contextual e a consulta por teclado.
- `design-system`, `brand` e `ui-styling` orientaram dimensões, brasões, superfícies e estados dos controles.
- `emil-design-eng`, `fix-layout-shift` e `animation-performance` orientaram transições curtas e a estabilidade da área de consulta.
- `impeccable`, `break-ui` e `iterate-until-verified` orientaram a revisão das capturas e a verificação com textos longos, ausências e volume de registros.

## Validação anterior à integração

- `npm run build` passou com verificação TypeScript e build Vite. `npm run lint` passou.
- No Chromium headless, as dimensões externas e os espaçamentos coincidiram com a Visão Geral em 1920 × 1080, 1600 × 900, 1440 × 900 e 1366 × 768. Nessas resoluções, a página coube na viewport e as cinco colunas couberam na área da tabela. A validação em 1024 × 768, 390 × 844 e 320 × 800 confirmou adaptação, rolagem local e cabeçalho fixo.
- Foram exercitados os 11 campos, os sete filtros, a busca por município sem acento e por SEI, a consulta vazia, a ordenação monetária, a paginação, a ausência de valores, a seleção com retorno de foco, a tela cheia e a preferência por movimento reduzido. A simulação de falha validou carregamento, erro e nova tentativa.
