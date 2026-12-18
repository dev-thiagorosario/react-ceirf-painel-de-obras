import logo from '../assets/logo-sspba-160.webp'
import { Icon } from '../components/Icon'
import { DashboardNav } from './overview/DashboardNav'
import './investments/investments.css'
import './consultation.css'

export function ConsultationHeader({ fullscreen, toggleFullscreen }: {
  fullscreen: boolean
  toggleFullscreen: () => void
}) {
  return (
    <header className="investments-header">
      <div className="overview-identity">
        <img src={logo} alt="Brasão oficial da SSP da Bahia" width="48" height="48" />
        <p><strong>Painel de Obras</strong><span>SSP Bahia · CEIRF</span></p>
      </div>
      <DashboardNav />
      {document.fullscreenEnabled && (
        <button type="button" className="fullscreen-button" onClick={toggleFullscreen}
          aria-label={fullscreen ? 'Sair da tela cheia' : 'Apresentar em tela cheia'}>
          <Icon name={fullscreen ? 'contract' : 'expand'} size={18} />
          <span>{fullscreen ? 'Sair da tela cheia' : 'Tela cheia'}</span>
        </button>
      )}
    </header>
  )
}
