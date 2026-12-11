import { Fragment } from 'react'
import { countFormat } from './metricFormats'

export function MetricValue({ value, loading, format = countFormat }: {
  value: number | null | undefined
  loading?: boolean
  format?: Intl.NumberFormat
}) {
  if (loading) return <span className="metric-placeholder" aria-hidden="true" />
  if (value == null) return <span className="metric-missing">Indisponível</span>
  return (
    <span>{format.formatToParts(value).map(({ type, value: part }, index) => (
      <Fragment key={index}>{part}{type === 'group' && <wbr />}</Fragment>
    ))}</span>
  )
}
