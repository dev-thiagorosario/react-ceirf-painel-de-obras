import { useEffect, useRef, useState } from 'react'
import { StageChart } from './StageChart'
import { forces } from './forceIdentity'
import { QueryStatus } from './QueryStatus'
import logo from '../../assets/logo-sspba-160.webp'
import { Icon } from '../../components/Icon'
import { DashboardNav } from '../overview/DashboardNav'
import { SurveyBackdrop } from '../overview/SurveyBackdrop'
import { ComparisonChart } from './ComparisonChart'
import { WorkStatusChart } from './WorkStatusChart'
import { FinancialSummary } from './FinancialSummary'
import { ForceChart } from './ForceChart'
import type { InvestmentsSource, Scope } from './investmentsSource'
import { useInvestments } from './useInvestments'
import './investments.css'
import './financialCharts.css'

export function InvestmentsPage({ source }: { source: InvestmentsSource }) {
  const [selected, onSelect] = useState<Scope>(null)
  const selection = { selected, onSelect }
  const active = forces.find((force) => force.id === selected)
  const { totals, comparison, distribution, stages, works } = useInvestments(source, selected)
  const updating = [totals, comparison, stages, works].some((query) => query.status === 'loading')
  const [fullscreen, setFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => setFullscreen(document.fullscreenElement === root.current)
    document.addEventListener('fullscreenchange', update)
    return () => document.removeEventListener('fullscreenchange', update)
  }, [])

  async function toggleFullscreen() {
    if (!root.current) return
    setFullscreenError(false)
    try {
      if (document.fullscreenElement === root.current) await document.exitFullscreen()
      else await root.current.requestFullscreen()
    } catch {
      setFullscreenError(true)
    }
  }

  return (
    <div className="overview investments" id="indicadores" ref={root}>
      <SurveyBackdrop />
      <div className="investments-layout">
        <header className="investments-header">
          <div className="overview-identity">
            <img src={logo} alt="Brasão oficial da SSP da Bahia" width="48" height="48" />
            <p>
              <strong>Painel de Obras</strong>
              <span>SSP Bahia · CEIRF</span>
            </p>
          </div>
          <DashboardNav />
          {document.fullscreenEnabled && (
            <button
              type="button"
              className="fullscreen-button"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? 'Sair da tela cheia' : 'Apresentar em tela cheia'}
            >
              <Icon name={fullscreen ? 'contract' : 'expand'} size={18} />
              <span>{fullscreen ? 'Sair da tela cheia' : 'Tela cheia'}</span>
            </button>
          )}
        </header>

        <div className="investments-title">
          <h1>
            Indicadores <span>e Investimentos</span>
          </h1>
          <p className="investment-scope" role="status">
            {active ? active.name + ' — ' + selected : 'Todas as forças'}
          </p>
          {fullscreenError && <p role="alert">Tela cheia indisponível.</p>}
          {source.mode === 'demo' && (
            <p className="overview-demo">
              <Icon name="info" size={16} /> Dados demonstrativos
            </p>
          )}
        </div>

        <span className="visually-hidden" role="status">
          {updating && 'Atualizando indicadores…'}
        </span>
        <FinancialSummary query={totals} />
        <div className="investment-analysis">
          {comparison.data ? (
            <ComparisonChart comparison={comparison.data} />
          ) : (
            <section className="investment-panel financial-panel">
              <header className="investment-panel-heading"><h2>Valor inicial × Valor atual</h2></header>
              <QueryStatus query={comparison} empty="Sem contratos disponíveis." />
            </section>
          )}
          <ForceChart query={distribution} {...selection} />
          <StageChart query={stages} />
          <WorkStatusChart query={works} />
        </div>
      </div>
    </div>
  )
}
