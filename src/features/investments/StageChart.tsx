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

  const axis = financialAxis(rows.map(row => ({ amounts: [0, row.currentBrl] })))
  const ratio = (amount: number) => amount / axis.maximum

  return (
    <section className="investment-panel stage-panel" aria-labelledby="stage-title">
      <header className="investment-panel-heading">
        <h2 id="stage-title">Investimentos por etapa</h2>
        <div className="stage-key"><span>Valor pago</span><span>Saldo a pagar</span></div>
      </header>
      {selected ? <>
        <div className="stage-plot">
          {axis.ticks.map(value => (
            <div aria-hidden="true" className="stage-rule" key={value} style={{ bottom: ratio(value) * 100 + '%' }}>
              <span>{value ? formatValue(value, true, true) : 'R$ 0'}</span>
            </div>
          ))}
          {rows.map((row, index) => {
            const { label, currentBrl, paidBrl, balanceBrl } = row
            const valid = currentBrl != null && paidBrl != null && balanceBrl != null && balanceBrl >= 0
            return (
              <button key={label} type="button" aria-pressed={label === selected.label}
                aria-label={[label, ...fields.map(([key, name]) => name + ' ' + formatValue(row[key]))].join(', ')}
                onMouseEnter={() => previewStage(label)} onMouseLeave={() => previewStage('')}
                onFocus={() => previewStage(label)} onBlur={() => previewStage('')}
                onClick={() => select(label)} onKeyDown={event => { if (event.key === 'Escape') previewStage('') }}>
                {valid ? <span className="stage-bar" style={{ animationDelay: 100 + index * 22 + 'ms' }}>
                  <span style={{ transform: `translateY(-${ratio(paidBrl) * 100}%) scaleY(${ratio(balanceBrl)})` }} />
                  <span style={{ transform: 'scaleY(' + ratio(paidBrl) + ')' }} />
                </span> : '—'}
                <span className="stage-label">{label}</span>
                <span className="stage-short">{label === 'Sem etapa' ? 'S/E' : label.replace('Etapa ', '')}</span>
                {preview === label && label !== selected.label && (
                  <span className="stage-tip" role="tooltip">
                    <strong>{label}</strong>
                    {fields.map(([key, name]) => (
                      <span key={key}>{name} <b>{formatValue(row[key])}</b></span>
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
            <div key={key}><dt>{name}</dt><dd>{formatValue(selected[key])}</dd></div>
          ))}</dl>
        </div>
      </> : <QueryStatus query={query} empty="Sem investimentos por etapa." />}
    </section>
  )
}
