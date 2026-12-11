import logo from '../../assets/logo-sspba-160.webp'
import { Icon } from '../../components/Icon'
import { DashboardNav } from '../overview/DashboardNav'
import { SurveyBackdrop } from '../overview/SurveyBackdrop'
import { ComparisonChart } from './ComparisonChart'
import { FinancialCurveChart } from './FinancialCurveChart'
import { FinancialSummary } from './FinancialSummary'
import { ForceChart } from './ForceChart'
import type { InvestmentsSource } from './investmentsSource'
import { useInvestments } from './useInvestments'
import './investments.css'
import './financialCharts.css'

export function InvestmentsPage({ source }: { source: InvestmentsSource }) {
  const { state, retry } = useInvestments(source)
  return (
    <div className="overview investments" id="indicadores">
      <SurveyBackdrop />
      <div className="investments-layout">
        <header className="investments-header">
          <div className="overview-identity">
            <img src={logo} alt="Brasão oficial da SSP da Bahia" width="48" height="48" />
            <p><strong>Painel de Obras</strong><span>SSP Bahia · CEIRF</span></p>
          </div>
          <DashboardNav />
        </header>

        <div className="investments-title">
          <h1>Indicadores <span>e Investimentos</span></h1>
          {source.mode === 'demo' && (
            <p className="overview-demo"><Icon name="info" size={16} /> Dados demonstrativos</p>
          )}
        </div>

        <div className="visually-hidden" role="status">
          {state.status === 'loading' ? 'Carregando indicadores.'
            : state.status === 'ready' ? 'Indicadores carregados.' : ''}
        </div>
        {state.status === 'ready' ? (
          <div className="investment-content">
            <FinancialSummary totals={state.data.totals} />
            <div className="investment-analysis">
              <div className="investment-charts">
                <ComparisonChart comparison={state.data.comparison} />
                <FinancialCurveChart curve={state.data.financialCurve} demo={source.mode === 'demo'} />
              </div>
              <ForceChart byForce={state.data.byForce} />
            </div>
          </div>
        ) : (
          <div className="investment-status">
            {state.status === 'error' ? (
              <>
                <p role="alert">Não foi possível carregar os indicadores.</p>
                <button className="overview-retry" type="button" onClick={retry}><Icon name="refresh" size={16} /> Tentar novamente</button>
              </>
            ) : <p aria-hidden="true">Carregando indicadores…</p>}
          </div>
        )}
      </div>
    </div>
  )
}
