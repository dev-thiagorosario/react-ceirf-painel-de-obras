import { Icon } from '../../components/Icon'
import { MetricValue } from './MetricValue'
import { moneyFormat } from './metricFormats'
import type { OverviewIndicators } from './overviewSource'

const metrics = [
  { key: 'requests', label: 'Pleitos', icon: 'requests', anchor: 'pleitos' },
  { key: 'readyToOpen', label: 'Obras aptas a inaugurar', icon: 'ready', anchor: 'obras' },
  { key: 'opened', label: 'Obras inauguradas', icon: 'opened' },
  { key: 'inProgress', label: 'Obras em execução', icon: 'construction' },
  { key: 'investedBrl', label: 'Valor investido', icon: 'investment' },
] as const

export function OverviewMetrics({ indicators, formatted, partial, loading }: {
  formatted?: string
  partial?: boolean
  indicators?: OverviewIndicators
  loading: boolean
}) {
  return (
    <dl className="overview-metrics" id="indicadores" tabIndex={-1} aria-label="Indicadores e Investimentos" aria-busy={loading}>
      {metrics.map((metric) => {
        const anchor = 'anchor' in metric ? metric.anchor : undefined

        return (
          <div key={metric.key} id={anchor} tabIndex={anchor ? -1 : undefined} className={`overview-metric metric-${metric.key}`}>
            <dt><span className="overview-glyph"><Icon name={metric.icon} size={22} /></span>{metric.label}{metric.key === 'investedBrl' && partial && ' · cobertura parcial'}</dt>
            <dd>
              <MetricValue formatted={metric.key === 'investedBrl' ? formatted : undefined} value={indicators?.[metric.key]} loading={loading}
                format={metric.key === 'investedBrl' ? moneyFormat : undefined} />
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
