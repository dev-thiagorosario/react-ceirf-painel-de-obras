import { useState, type CSSProperties } from 'react'
import { AnimatedValue } from './AnimatedValue'
import type { StatusDistribution, WorkStatus } from './investmentsSource'
import { QueryStatus } from './QueryStatus'
import type { Query } from './useInvestments'

const colors: Record<WorkStatus, string> = {
  INAUGURADA: 'var(--paid)', 'EM EXECUÇÃO': '#77abe1', CONCLUÍDA: '#a8d890',
  ENTREGUE: 'var(--analysis-cyan)', PENDÊNCIA: 'var(--overview-gold)', SUPRIMIDA: '#8397ab',
  'CT. RESCINDIDO': '#e79891', 'SEM INFORMAÇÃO': '#d2d6da',
}
const percent = new Intl.NumberFormat('pt-BR', { style: 'percent', minimumFractionDigits: 2 })

export function WorkStatusChart({ query }: { query: Query<StatusDistribution> }) {
  const [selection, select] = useState<WorkStatus | null>(null)
  const [hover, preview] = useState<WorkStatus | null>(null)
  const data = query.data
  const active = data?.rows.find(row => row.label === selection)
  const toggle = (label: WorkStatus) => select(selection === label ? null : label)
  const attributes = (label: WorkStatus) => ({
    style: { '--status-color': colors[label] } as CSSProperties,
    'data-hover': hover === label || undefined,
    'data-selected': active?.label === label || undefined,
    onMouseEnter: () => preview(label),
    onMouseLeave: () => preview(null),
    onClick: () => toggle(label),
  })

  return (
    <section className="investment-panel investment-works-status" aria-labelledby="works-heading">
      <header className="investment-panel-heading"><h2 id="works-heading">Situação das obras</h2></header>
      {data && data.total > 0 ? (
        <div className="status-content">
          <div className="status-ring">
            <svg viewBox="0 0 100 100" aria-hidden="true" data-filtered={!!active}>
              {data.rows.map(({ label, share }, index) => {
                const start = data.rows.slice(0, index).reduce((sum, row) => sum + row.share, 0)
                const length = 100 * share
                const gap = Math.min(.42, length * .18)
                return <circle key={label} {...attributes(label)} cx="50" cy="50" r="43" pathLength="100"
                  strokeDasharray={`${length - gap} 100`} strokeDashoffset={-100 * start - gap / 2} />
              })}
            </svg>
            <div className="status-center" aria-live="polite">
              <strong><AnimatedValue value={active?.count ?? data.total} money={false} /></strong>
              {active?.label ?? 'Total de obras'}
              {active && <span>{percent.format(active.share)} do total</span>}
            </div>
          </div>
          <div className="status-list">
            {data.rows.map(({ label, count, share }) => (
              <button key={label} type="button" {...attributes(label)} aria-pressed={active?.label === label}>
                <span>{label}</span><strong>{count}</strong><span>{percent.format(share)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : <QueryStatus query={query} empty="Sem obras neste recorte." />}
    </section>
  )
}
