# Indicadores e Investimentos

A rota `#indicadores` injeta `apiInvestmentsSource` em `InvestmentsPage`. A distribuição e a comparação por contrato são consolidadas. Selecionar forças atualiza os cinco totais financeiros, as etapas e a situação das obras. PC-PM é independente. Limpar a seleção omite o filtro.

O comparativo mostra uma janela de até oito contratos na ordem recebida. As setas, Home, End e Page Up/Down permitem navegar. A seleção acompanha o identificador do contrato e volta ao primeiro se ele sair do conjunto. Etapa e situação são seleções locais. A legenda da rosca oferece os mesmos controles dos segmentos, inclusive para categorias com zero obras.

## Integração

O cliente em `src/features/api.ts` usa `VITE_API_URL`, com padrão `/api`. O servidor de desenvolvimento Vite encaminha esse prefixo para o Docker em `http://localhost:4200`. Em homologação e produção, encaminhe o mesmo prefixo na origem do frontend ou defina a URL da API no build e configure CORS no serviço.

Os totais usam os decimais e textos formatados do Laravel. Cada indicador informa cobertura parcial conforme `meta.partial_coverage`. Etapas chegam como uma lista em `data`. A rosca usa `total_builds` e os percentuais de `statuses`. Os filtros são enviados como `force` ou `force[]`.

O cache em memória dura 30 segundos por URL validada. As consultas cancelam ao mudar de recorte. Cada indicador permite nova tentativa independente. Execute `node --test tests/*.test.mjs` para testes locais e `node tests/live.mjs` para verificar as 15 rotas com Docker ativo.
