import { useState } from 'react'
import { financialAxis } from './financialChartModel'
import { formatValue } from './investmentFormats'
import type { Stage } from './investmentsSource'
import { QueryStatus } from './QueryStatus'
import type { Query } from './useInvestments'

const fields = [
  ['initialBrl', 'Inicial'], ['currentBrl', 'Atualizado'], ['amendedBrl', 'Aditado'],
  ['paidBrl', 'Pago'], ['balanceBrl', 'Saldo a pagar'],
] as const

export function StageChart({ query }: { query: Query<readonly Stage[]> }) {
  const [selection, select] = useState('')
  const [preview, previewStage] = useState('')
  const rows = query.data ?? []
  const selected = rows.find(row => row.label === selection) ?? rows[0]

  const axis = financialAxis(rows.flatMap(row => [
    { amounts: [row.paidBrl, row.balanceBrl] as const }, { amounts: [0, row.currentBrl] as const },
  ]))
  const ratio = (amount: number) => amount / (axis.maximum - axis.minimum)
  const position = (amount: number) => ratio(amount - axis.minimum)
  const bar = (value: number, start = 0) =>
    `translateY(${-position(start) * 100}%) scaleY(${ratio(value)})`

  return (
    <section className="investment-panel stage-panel" aria-labelledby="stage-title">
      <header className="investment-panel-heading">
        <h2 id="stage-title">Investimentos por etapa</h2>
        <div className="stage-key"><span>Valor pago</span><span>Saldo a pagar</span></div>
      </header>
      {selected ? <>
        <div className="stage-plot">
          {axis.ticks.map(value => (
            <div aria-hidden="true" className="stage-rule" key={value} style={{ bottom: position(value) * 100 + '%' }}>
              <span>{value ? formatValue(value, true, true) : 'R$ 0'}</span>
            </div>
          ))}
          {rows.map((row, index) => {
            const { label, currentBrl, paidBrl, balanceBrl } = row
            const valid = currentBrl != null && paidBrl != null && balanceBrl != null
            return (
              <button key={label} type="button" aria-pressed={label === selected.label}
                aria-label={[label, ...fields.map(([key, name]) => name + ' ' + row.formatted[key])].join(', ')}
                onMouseEnter={() => previewStage(label)} onMouseLeave={() => previewStage('')}
                onFocus={() => previewStage(label)} onBlur={() => previewStage('')}
                onClick={() => select(label)} onKeyDown={event => { if (event.key === 'Escape') previewStage('') }}>
                {valid ? <span className="stage-bar" style={{ animationDelay: 100 + index * 22 + 'ms' }}>
                  <span style={{ transform: bar(balanceBrl, Math.sign(paidBrl) === Math.sign(balanceBrl) ? paidBrl : 0) }} />
                  <span style={{ transform: bar(paidBrl) }} />
                </span> : '—'}
                <span className="stage-label">{label}</span>
                <span className="stage-short">{label === 'Sem etapa' ? 'S/E' : label.replace('Etapa ', '')}</span>
                {preview === label && label !== selected.label && (
                  <span className="stage-tip" role="tooltip">
                    <strong>{label}</strong>
                    {fields.map(([key, name]) => (
                      <span key={key}>{name} <b>{row.formatted[key]}</b></span>
                    ))}
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <div className="stage-detail">
          <strong>{selected.label}</strong>
          <dl>{fields.map(([key, name]) => (
            <div key={key}><dt>{name}</dt><dd>{selected.formatted[key]}</dd></div>
          ))}</dl>
        </div>
      </> : <QueryStatus query={query} empty="Sem investimentos por etapa." />}
    </section>
  )
}
