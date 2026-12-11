import { useEffect, useRef, useState } from 'react'
import logo from '../../assets/logo-sspba-160.webp'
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
  const unavailable = indicators && Object.values(indicators).every((value) => value == null)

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
      <div className="overview-layout">
        <div className="overview-identity">
          <img src={logo} alt="Brasão oficial da SSP da Bahia" width="64" height="64" />
          <p><strong>Secretaria da Segurança Pública</strong><span>Estado da Bahia</span></p>
        </div>

        {typeof document !== 'undefined' && document.fullscreenEnabled && (
          <button type="button" className="fullscreen-button" onClick={toggleFullscreen}
            aria-label={fullscreen ? 'Sair da tela cheia' : 'Apresentar em tela cheia'}>
            <Icon name={fullscreen ? 'contract' : 'expand'} size={18} />
            <span>{fullscreen ? 'Sair da tela cheia' : 'Tela cheia'}</span>
          </button>
        )}

        <div className="overview-title">
          <h1>Painel de <span>Obras</span></h1>
          <p>Coordenação Executiva de Infraestrutura da Rede <span>Física — CEIRF</span></p>
        </div>

        <DashboardNav />

        <div className="overview-data">
          {source.mode === 'demo' && (
            <p className="overview-demo"><Icon name="info" size={16} /> Dados demonstrativos</p>
          )}
          <p className={unavailable || state.status === 'error' ? 'overview-status' : 'visually-hidden'} role="status">
            {state.status === 'error' ? 'Não foi possível carregar os indicadores.'
              : loading ? 'Carregando indicadores.'
              : unavailable ? 'Nenhum indicador disponível.'
              : 'Indicadores carregados.'}
          </p>
          {state.status === 'error' && (
            <button className="overview-retry" type="button" onClick={retry}>
              <Icon name="refresh" size={16} /> Tentar novamente
            </button>
          )}
          <OverviewMetrics indicators={indicators} loading={loading} />
          {fullscreenError && <p className="overview-status" role="status">O navegador não conseguiu alterar a tela cheia.</p>}
        </div>
      </div>
    </div>
  )
}
