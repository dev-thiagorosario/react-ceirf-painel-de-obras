import { Fragment } from 'react'
import { countFormat } from './metricFormats'

export function MetricValue({ value, loading, format = countFormat }: {
  value: number | null | undefined
  loading?: boolean
  format?: Intl.NumberFormat
}) {
  if (loading) return <span className="metric-placeholder" aria-hidden="true" />
  if (value == null) return <span className="metric-missing">Indisponível</span>
  const parts = format.formatToParts(value)
  const length = parts.reduce((total, part) => total + part.value.length, 0)
  // Reserve space for grouping separators and the currency prefix in narrow columns.
  const fontSize = `clamp(1rem, ${160 / length}cqi, 1em)`
  return (
    <span style={{ fontSize }}>{parts.map(({ type, value: part }, index) => (
      <Fragment key={index}>{part}{type === 'group' && <wbr />}</Fragment>
    ))}</span>
  )
}
