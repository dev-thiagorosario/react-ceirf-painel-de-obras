import { countFormat, moneyFormat } from '../overview/metricFormats'

const compactMoney = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  notation: 'compact',
  maximumFractionDigits: 1,
})

export function formatValue(value: number | null | undefined, money = true, compact = false) {
  if (value == null) return 'Sem dados'
  if (!money) return countFormat.format(value)
  return (compact && Math.abs(value) >= 1000 ? compactMoney : moneyFormat).format(value)
}
