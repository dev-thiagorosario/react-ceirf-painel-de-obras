import { useMemo } from 'react'
import { FinancialLineChart } from './FinancialLineChart'
import { formatValue } from './investmentFormats'
import type { InvestmentsData } from './investmentsSource'

const dimensions = {
  contract: ['contrato', 'Contratos'],
  work: ['obra', 'Obras'],
  record: ['registro financeiro', 'Registros financeiros'],
} as const
const labels = ['Valor inicial', 'Valor atual'] as const

export function ComparisonChart({ comparison }: { comparison: InvestmentsData['comparison'] }) {
  const [dimension, axisLabel] = dimensions[comparison.dimension]
  const points = useMemo(() => comparison.records.map((record, index) => ({
    id: record.id,
    label: record.label,
    position: index,
    amounts: [record.initialBrl, record.currentBrl] as const,
    details: record.differenceBrl == null ? undefined : [
      { label: 'Diferença financeira', value: formatValue(record.differenceBrl) },
    ],
  })), [comparison.records])

  return <FinancialLineChart title="Valor inicial × Valor atual"
    description={`Comparação por ${dimension}, na ordem da fonte`}
    axisLabel={axisLabel} labels={labels} points={points} />
}
