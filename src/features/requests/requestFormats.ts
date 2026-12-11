import { moneyFormat } from '../overview/metricFormats'

export const countFormat = new Intl.NumberFormat('pt-BR')

export function formatEstimate(value: number | null) {
  return value != null && Number.isFinite(value) ? moneyFormat.format(value) : null
}
