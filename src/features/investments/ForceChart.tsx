import { useState, type CSSProperties } from 'react'
import { ChartMark } from './ChartMark'
import { createScale } from './chartScale'
import { forces } from './forceIdentity'
import { formatValue } from './investmentFormats'
import type { ForceId, InvestmentsData } from './investmentsSource'

const columns = [
  { key: 'requests', label: 'Pleitos', money: false },
  { key: 'estimatedBrl', label: 'Valor estimado', money: true },
  { key: 'paidBrl', label: 'Valor investido', money: true },
] as const

export function ForceChart({ byForce }: { byForce: InvestmentsData['byForce'] }) {
  const [selected, setSelected] = useState<ForceId | null>(null)
  const [hovered, setHovered] = useState<ForceId | null>(null)
  const [focused, setFocused] = useState<ForceId | null>(null)
  const active = hovered ?? focused ?? selected
  const detail = forces.find(({ id }) => id === active)
  const scales = columns.map(({ key }) => createScale(forces.map(({ id }) => byForce[id]?.[key])))

  return (
    <section className="investment-panel force-panel" aria-labelledby="force-heading">
      <header className="investment-panel-heading">
        <h2 id="force-heading">Distribuição por força</h2>
        <p>Pleitos, estimativas iniciais e pagamentos efetuados</p>
      </header>
      <table className="force-chart">
        <thead>
          <tr>
            <th scope="col">Força</th>
            {columns.map(({ key, label }) => <th key={key} scope="col">{label}</th>)}
          </tr>
        </thead>
        <tbody>
          {forces.map(({ id, name, emblems, color }) => (
            <tr key={id} data-highlighted={active === id || undefined}
              style={{ '--force-accent': color } as CSSProperties}
              onMouseEnter={() => setHovered(id)} onMouseLeave={() => setHovered(null)}>
              <th scope="row">
                <button type="button" className="force-button" aria-label={`${id} — ${name}`}
                  aria-pressed={selected === id} aria-controls="force-detail"
                  onFocus={() => { setHovered(null); setFocused(id) }} onBlur={() => setFocused(null)}
                  onClick={() => setSelected(selected === id ? null : id)}>
                  <span className="force-emblems" aria-hidden="true">
                    {emblems.map((emblem) => <img key={emblem} src={emblem} alt="" width="28" height="28" />)}
                  </span>
                  <span className="force-code">{id}</span>
                </button>
              </th>
              {columns.map(({ key, money }, index) => {
                const value = byForce[id]?.[key]
                return (
                  <td key={key}>
                    <span className="visually-hidden">{formatValue(value, money)}</span>
                    <span className="chart-value" aria-hidden="true" data-missing={value == null || undefined}>
                      {value == null ? '—' : formatValue(value, money, true)}
                    </span>
                    <ChartMark value={value} scale={scales[index]} />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div id="force-detail" className="investment-detail force-detail">
        {detail ? (
          <>
            <p className="detail-title">{detail.name}</p>
            <dl>
              {columns.map(({ key, label, money }) => (
                <div key={key}><dt>{label}</dt><dd>{formatValue(byForce[detail.id]?.[key], money)}</dd></div>
              ))}
            </dl>
          </>
        ) : (
          <p className="detail-hint">Selecione uma força para consultar os valores completos.</p>
        )}
      </div>
    </section>
  )
}
