import { useEffect, useState } from 'react'
import { Icon } from '../../components/Icon'

const destinations = [
  { id: 'visao-geral', label: 'Visão Geral', icon: 'overview' },
  { id: 'indicadores', label: 'Indicadores e Investimentos', icon: 'analytics' },
  { id: 'obras', label: 'Obras', icon: 'works' },
  { id: 'pleitos', label: 'Pleitos', icon: 'requests' },
] as const

export function DashboardNav() {
  const [hash, setHash] = useState(() => window.location.hash.slice(1))
  const active = destinations.some(({ id }) => id === hash) ? hash : 'visao-geral'

  useEffect(() => {
    function update() {
      setHash(window.location.hash.slice(1))
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  return (
    <nav className="dashboard-nav" aria-label="Áreas do painel">
      {destinations.map(({ id, label, icon }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
          <Icon name={icon} size={17} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
