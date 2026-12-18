import { AnimatedValue } from '../investments/AnimatedValue'
import { countFormat } from './metricFormats'

export function MetricValue({ value, formatted, loading, format = countFormat }: {
  value: number | null | undefined
  formatted?: string
  loading?: boolean
  format?: Intl.NumberFormat
}) {
  if (loading) return <span className="metric-placeholder" aria-hidden="true" />
  if (value == null) return <span className="metric-missing">Indisponível</span>
  const length = (formatted ?? format.format(value)).length
  // Reserve space for grouping separators and the currency prefix in narrow columns.
  const fontSize = `clamp(1rem, ${160 / length}cqi, 1em)`
  return (
    <span style={{ fontSize }}>
      <AnimatedValue value={value} money={format !== countFormat} formatted={formatted} />
    </span>
  )
}
