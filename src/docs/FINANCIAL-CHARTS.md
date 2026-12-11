# Gráficos financeiros

A tela **Indicadores e Investimentos** usa o contrato de apresentação em [investmentsSource.ts](../features/investments/investmentsSource.ts). Uma implementação oficial de `InvestmentsSource` deve adaptar a resposta do Laravel para esse modelo e respeitar o `AbortSignal` recebido no carregamento.

## Requisitos para o Laravel

| Módulo | Campos esperados | Regras da fonte |
| --- | --- | --- |
| Valor inicial × Valor atual | Tipo de registro, identificador estável, rótulo oficial de exibição, valor inicial e valor atual em BRL | Entregar na ordem oficial. O frontend mantém essa ordem e usa o eixo horizontal categórico. A integração com o FIPLAN e o significado de valor atual ficam no Laravel. |
| Diferença por registro | `differenceBrl`, opcional | Informar a definição e a convenção de sinal no contrato. |
| Curva S financeira | Data de referência ISO (`AAAA-MM-DD`), rótulo do período, planejado acumulado e realizado acumulado em BRL | Entregar um ponto consolidado por data, em ordem cronológica crescente. A escala horizontal respeita o intervalo real entre as datas. |
| Detalhes da Curva S | Planejado e realizado no período, desvio em BRL e percentual de execução, opcionais | Laravel fornece cálculos, regra de sinal do desvio e denominador do percentual. `executionPercent` usa pontos percentuais, por exemplo `75` para 75%. |

A Curva S requer um cronograma de desembolso e o histórico de pagamentos com datas de referência. O Laravel deve consolidar planejamento e pagamentos para o mesmo recorte financeiro, com início da acumulação, granularidade e regra de corte definidos. O campo realizado representa pagamentos efetivos. Os valores por período, acumulados, diferenças e percentuais vêm da fonte.

Use `null` para uma observação ausente e `0` para um zero confirmado. Uma lacuna interrompe a linha. Um período previsto sem pagamento confirmado pode ter planejado preenchido e realizado `null`. Entregue valores numéricos finitos em reais, com a precisão de centavos suportada pelo modelo de apresentação. Se o contrato de transporte usar centavos inteiros ou decimais em texto, a conversão pertence ao adaptador da fonte.

A fonte oficial ainda precisa ser conectada. Em [demoFinancialCurve.ts](../features/investments/demoFinancialCurve.ts), os períodos e valores são fictícios e independentes do comparativo, dos totais da página e do FIPLAN.

## Arquivos da implementação

- `InvestmentsPage.tsx` e `investments.css` organizam os gráficos em uma coluna ao lado da distribuição por força em desktop, com empilhamento em telas menores.
- `ComparisonChart.tsx` e `FinancialCurveChart.tsx` adaptam os dados recebidos aos pontos dos gráficos.
- `FinancialLineChart.tsx`, `FinancialPlot.tsx`, `financialChartModel.ts` e `financialCharts.css` compartilham navegação, legendas, detalhe monetário, escalas, SVG e movimento. A escala vertical permanece estável ao percorrer os registros. Apenas a janela visível gera marcadores no DOM.
- `investmentsSource.ts`, `demoInvestmentsSource.ts` e `demoFinancialCurve.ts` definem o contrato e as fontes demonstrativas.

## Skills aplicadas

- `design-first-ui-prompting` e `ui-ux-pro-max` orientaram a composição e a exploração por teclado, ponteiro, toque e janela deslizante.
- `pick-ui-library`, `design-system` e `ui-styling` orientaram o uso de SVG em React e os estados visuais com os tokens existentes.
- `emil-design-eng`, `animation-systems`, `animate`, `choreograph`, `interrupt-ui` e `animation-performance` orientaram o traçado progressivo e as transições de destaque.
- `impeccable`, `break-ui`, `fix-layout-shift`, `review-animations` e `iterate-until-verified` orientaram a revisão dos estados, do espaço reservado e dos cenários de validação.
