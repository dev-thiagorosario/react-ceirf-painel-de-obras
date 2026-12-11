import { Icon } from '../../components/Icon'
import { formatValue } from './investmentFormats'
import type { InvestmentTotals } from './investmentsSource'

const metrics = [
  { key: 'initialBrl', label: 'Investimento inicial' },
  { key: 'amendedBrl', label: 'Valor aditado' },
  { key: 'paidBrl', label: 'Investimento pago' },
  { key: 'balanceBrl', label: 'Saldo a pagar' },
] as const

export function FinancialSummary({ totals }: { totals: InvestmentTotals }) {
  return (
    <section className="investment-summary" aria-labelledby="financial-heading">
      <h2 id="financial-heading" className="visually-hidden">Resumo financeiro</h2>
      <dl>
        <div className="investment-total">
          <dt><Icon name="investment" size={22} /> Investimento total <span>Valor atualizado</span></dt>
          <dd>{formatValue(totals.currentBrl)}</dd>
        </div>
        <div className="investment-summary-lines">
          {metrics.map(({ key, label }) => (
            <div className="investment-summary-item" key={key} data-metric={key}>
              <dt>{label}</dt>
              <dd>{formatValue(totals[key])}</dd>
            </div>
          ))}
        </div>
      </dl>
    </section>
  )
}
