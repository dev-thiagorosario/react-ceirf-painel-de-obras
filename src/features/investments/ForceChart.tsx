import type { Query } from './useInvestments'
import { QueryStatus } from './QueryStatus'
import { type CSSProperties } from 'react'
import { ChartMark } from './ChartMark'
import { createScale } from './chartScale'
import { forces } from './forceIdentity'
import { formatValue } from './investmentFormats'
import type { ForceSelection, InvestmentsData } from './investmentsSource'

const columns = [
  { key: 'requests', label: 'Pleitos', money: false },
  { key: 'estimatedBrl', label: 'Valor estimado', money: true },
  { key: 'paidBrl', label: 'Valor investido', money: true },
] as const

export function ForceChart({
  query,
  selected,
  onSelect,
}: ForceSelection & { query: Query<InvestmentsData['byForce']> }) {
  const byForce = query.data ?? {}
  const scales = columns.map(({ key }) => createScale(forces.map(({ id }) => byForce[id]?.[key])))

  return (
    <section className="investment-panel force-panel" aria-labelledby="force-heading">
      <header className="investment-panel-heading">
        <h2 id="force-heading">Distribuição por força · Geral</h2>
        {selected ? (
          <button type="button" onClick={() => onSelect(null)}>Limpar filtro</button>
        ) : <p>Selecione para filtrar</p>}
      </header>
      <table className="force-chart">
        <thead>
          <tr>
            <th scope="col">Força</th>
            {columns.map(({ key, label }) => (
              <th key={key} scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {forces.map(({ id, name, emblems, color }) => (
            <tr
              key={id}
              onClick={() => {
                const next = selected?.includes(id) ? selected.filter(value => value !== id) : [...(selected ?? []), id]
                onSelect(next.length ? next : null)
              }}
              data-highlighted={selected?.includes(id) || undefined}
              style={{ '--force-accent': color } as CSSProperties}
            >
              <th scope="row">
                <button
                  type="button"
                  className="force-button"
                  aria-label={`${id} — ${name}`}
                  aria-pressed={selected?.includes(id) ?? false}
                >
                  <span className="force-emblems" aria-hidden="true">
                    {emblems.map((emblem) => (
                      <img key={emblem} src={emblem} alt="" width="28" height="28" />
                    ))}
                  </span>
                  <span className="force-code">{id}</span>
                </button>
              </th>
              {columns.map(({ key, money }, index) => {
                const value = byForce[id]?.[key]
                return (
                  <td key={key} title={formatValue(value, money)}>
                    <span className="visually-hidden">{formatValue(value, money)}</span>
                    <span className="chart-value" aria-hidden="true" data-missing={value == null || undefined}>
                      {value == null ? '—' : formatValue(value, money, true)}
                    </span>
                    {query.status === 'loading' ? (
                      <span className="investment-skeleton" />
                    ) : (
                      <ChartMark value={value} scale={scales[index]} />
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {(!query.data || !Object.keys(byForce).length) && (
        <QueryStatus query={query} empty="Distribuição indisponível." />
      )}
    </section>
  )
}
