# Indicadores e Investimentos

A rota `#indicadores` injeta `demoInvestmentsSource` em `InvestmentsPage`. O aviso de dados demonstrativos depende do modo da fonte. Nenhum endpoint está conectado.

## Recortes

A distribuição permanece consolidada. Cada linha alterna o recorte do painel. O botão Limpar filtro restaura o valor `null`. PC-PM tem registros próprios. Cada coluna usa uma escala independente. Valor investido corresponde ao pagamento, conforme a definição demonstrativa anterior.

O comparativo mostra uma janela de até oito contratos na ordem recebida. As setas, Home, End e Page Up/Down permitem navegar. A seleção volta ao primeiro contrato na troca do conjunto. Etapa e situação são seleções locais. A legenda da rosca oferece os mesmos controles dos segmentos, inclusive para categorias com zero obras.

## Fonte de dados

Os sete recortes são montados uma vez no módulo demonstrativo a partir de 48 contratos sintéticos. Cada contrato pertence a uma força e uma etapa. O modelo usa centavos na montagem e reais na apresentação. As contagens operacionais representam somente obras, separadas dos pleitos.

Para a integração, substituir a fonte injetada por um adaptador de InvestmentsSource. O Laravel deverá entregar distribuição, totais, contratos, etapas ordenadas com saldos conciliados e contagens com proporções de 0 a 1. Valores ausentes são representados por null. Não transportar a montagem das fixtures para o adaptador oficial.

As consultas de useInvestments recebem AbortSignal e permitem nova tentativa por módulo. Durante a atualização, os gráficos preservam a última resposta da mesma fonte para interpolar os novos valores.
