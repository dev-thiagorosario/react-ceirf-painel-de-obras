import { AnimatedValue } from './AnimatedValue'
import type { Query } from './useInvestments'
import { QueryStatus } from './QueryStatus'
import { Icon } from '../../components/Icon'
import { formatValue } from './investmentFormats'
import type { InvestmentTotals } from './investmentsSource'

const metrics = [
  { key: 'initialBrl', label: 'Investimento inicial' },
  { key: 'amendedBrl', label: 'Valor aditado' },
  { key: 'paidBrl', label: 'Investimento pago' },
  { key: 'balanceBrl', label: 'Saldo a pagar' },
] as const

export function FinancialSummary({ query }: { query: Query<InvestmentTotals> }) {
  function amount(key: keyof InvestmentTotals) {
    const value = query.data?.[key]
    return query.status === 'loading' && !query.data ? (
      <span className="investment-skeleton" />
    ) : (
      value == null ? <span data-missing>
        {formatValue(value)}
      </span> : <AnimatedValue value={value} />
    )
  }
  return (
    <section className="investment-summary" aria-labelledby="financial-heading">
      <h2 id="financial-heading" className="visually-hidden">
        Resumo financeiro
      </h2>
      {query.status === 'error' ? (
        <QueryStatus query={query} empty="" />
      ) : (
        <dl aria-busy={query.status === 'loading'}>
          <div className="investment-total">
            <dt>
              <Icon name="investment" size={22} /> Investimento total
            </dt>
            <dd>{amount('currentBrl')}</dd>
          </div>
          <div className="investment-summary-lines">
            {metrics.map(({ key, label }) => (
              <div className="investment-summary-item" key={key} data-metric={key}>
                <dt>{label}</dt>
                <dd>{amount(key)}</dd>
              </div>
            ))}
          </div>
        </dl>
      )}
    </section>
  )
}
