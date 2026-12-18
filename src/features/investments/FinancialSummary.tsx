import { AnimatedValue } from './AnimatedValue'
import type { Query } from './useInvestments'
import { Icon } from '../../components/Icon'
import type { InvestmentTotals, FinancialMetric } from './investmentsSource'

const metrics = [
  { key: 'initialBrl', label: 'Investimento inicial' },
  { key: 'amendedBrl', label: 'Valor aditado' },
  { key: 'paidBrl', label: 'Investimento pago' },
  { key: 'balanceBrl', label: 'Saldo a pagar' },
] as const

export function FinancialSummary({ queries }: {
  queries: Record<keyof InvestmentTotals, Query<FinancialMetric>>
}) {
  function amount(key: keyof InvestmentTotals) {
    const query = queries[key]
    if (query.status === 'loading') return <span className="investment-skeleton" />
    if (!query.data) return (
      <button className="overview-retry" type="button" onClick={query.retry}>
        Falha · Tentar novamente
      </button>
    )
    const { value, formatted, partial } = query.data
    return <>
      <AnimatedValue value={value} formatted={formatted} />
      {partial && <small className="coverage">Cobertura parcial</small>}
    </>
  }
  return (
    <section className="investment-summary" aria-labelledby="financial-heading">
      <h2 id="financial-heading" className="visually-hidden">Resumo financeiro</h2>
      <dl aria-busy={Object.values(queries).some(query => query.status === 'loading')}>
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
    </section>
  )
}
