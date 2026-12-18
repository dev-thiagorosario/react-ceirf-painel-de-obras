import { CotecAssistant } from './CotecAssistant'
import { useEffect, useRef, useState } from 'react'
import logo from '../../assets/logo-sspba-160.webp'
import pm from '../../assets/logo-pmba-160.webp'
import pc from '../../assets/logo-pcba-160.webp'
import cbm from '../../assets/logo-cbmba-160.webp'
import dpt from '../../assets/logo-dptba-160.webp'
import { Icon } from '../../components/Icon'
import { DashboardNav } from './DashboardNav'
import { OverviewMetrics } from './OverviewMetrics'
import { SurveyBackdrop } from './SurveyBackdrop'
import type { OverviewSource } from './overviewSource'
import { useOverview } from './useOverview'
import './overview.css'

export function OverviewPage({ source }: { source: OverviewSource }) {
  const [fullscreen, setFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState(false)
  const overview = useRef<HTMLDivElement>(null)
  const { state, retry } = useOverview(source, 'consolidated')
  const loading = state.status === 'loading'
  const indicators = state.status === 'ready' ? state.data.indicators : undefined
  const unavailable = indicators && Object.values(indicators).some((value) => value == null)

  useEffect(() => {
    function update() {
      setFullscreen(document.fullscreenElement === overview.current)
    }

    document.addEventListener('fullscreenchange', update)
    return () => document.removeEventListener('fullscreenchange', update)
  }, [])

  async function toggleFullscreen() {
    if (!overview.current) return
    setFullscreenError(false)

    try {
      if (document.fullscreenElement === overview.current) {
        await document.exitFullscreen()
      } else {
        await overview.current.requestFullscreen()
      }
    } catch {
      setFullscreenError(true)
    }
  }

  return (
    <div className="overview" id="visao-geral" tabIndex={-1} ref={overview}>
      <SurveyBackdrop />
      <div className="overview-layout executive">
        <header>
          <strong className="ceirf-mark">CEIRF</strong>
          <DashboardNav />
          {typeof document !== 'undefined' && document.fullscreenEnabled && (
            <button type="button" className="fullscreen-button" onClick={toggleFullscreen}
              aria-label={fullscreen ? 'Sair da tela cheia' : 'Apresentar em tela cheia'}>
              <Icon name={fullscreen ? 'contract' : 'expand'} size={18} />
              <span>{fullscreen ? 'Sair da tela cheia' : 'Tela cheia'}</span>
            </button>
          )}
        </header>

        <div className="overview-brand">
          <div className="overview-identity">
            <img src={logo} alt="Brasão oficial da SSP da Bahia" width="64" height="64" />
            <p><strong>Secretaria da Segurança Pública</strong><span>Estado da Bahia</span></p>
          </div>

          <div className="overview-title">
            <h1>Painel de <span>Obras</span></h1>
            <p>Coordenação Executiva de Infraestrutura da Rede <span>Física — CEIRF</span></p>
          </div>

          <div className="overview-forces">
            <img src={pm} alt="Polícia Militar" />
            <img src={pc} alt="Polícia Civil" />
            <img src={cbm} alt="Corpo de Bombeiros Militar" />
            <img src={dpt} alt="Departamento de Polícia Técnica" />
          </div>
        </div>

        <div className="overview-data">
          <p className={unavailable || state.status === 'error' ? 'overview-status' : 'visually-hidden'} role="status">
            {state.status === 'error' ? 'Não foi possível carregar os indicadores.'
              : loading ? 'Carregando indicadores.'
              : unavailable ? 'Há indicadores indisponíveis.'
              : 'Indicadores carregados.'}
          </p>
          {(unavailable || state.status === 'error') && (
            <button className="overview-retry" type="button" onClick={retry}>
              <Icon name="refresh" size={16} /> Tentar novamente
            </button>
          )}
          <OverviewMetrics formatted={state.status === 'ready' ? state.data.formatted : undefined}
            partial={state.status === 'ready' && state.data.partial} indicators={indicators} loading={loading} />
          {fullscreenError && <p className="overview-status" role="status">O navegador não conseguiu alterar a tela cheia.</p>}
        </div>

        <footer className="overview-support">
          <CotecAssistant />
        </footer>
      </div>
    </div>
  )
}
