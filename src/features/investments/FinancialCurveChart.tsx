import { useMemo } from 'react'
import { FinancialLineChart } from './FinancialLineChart'
import { formatValue } from './investmentFormats'
import type { FinancialCurve, FinancialPeriod } from './investmentsSource'

const labels = ['Planejado acumulado', 'Realizado acumulado'] as const
const moneyDetails = [
  ['plannedPeriodBrl', 'Planejado no período'],
  ['actualPeriodBrl', 'Realizado no período'],
  ['deviationBrl', 'Desvio financeiro'],
] as const
const percentFormat = new Intl.NumberFormat('pt-BR', {
  style: 'percent', maximumFractionDigits: 2,
})

function getPeriodDetails(period: FinancialPeriod): { label: string; value: string }[] {
  const details = moneyDetails.flatMap<{ label: string; value: string }>(([key, label]) => period[key] == null ? [] : [
    { label, value: formatValue(period[key]) },
  ])
  if (period.executionPercent != null) {
    details.push({ label: 'Execução financeira', value: percentFormat.format(period.executionPercent / 100) })
  }
  return details
}

export function FinancialCurveChart({ curve, demo }: { curve?: FinancialCurve; demo: boolean }) {
  const points = useMemo(() => (curve?.periods ?? []).map((period) => ({
    id: period.date,
    label: period.label,
    position: Date.parse(period.date),
    amounts: [period.plannedAccumulatedBrl, period.actualAccumulatedBrl] as const,
    details: getPeriodDetails(period),
  })), [curve])

  return <FinancialLineChart title="Curva S financeira" description="Execução financeira acumulada por período"
    axisLabel="Períodos" labels={labels} points={points} fill demo={demo} />
}
