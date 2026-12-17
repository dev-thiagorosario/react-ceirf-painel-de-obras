import { useLayoutEffect, useRef, useState } from 'react'
import mascot from '../../assets/assitente-2.png'
import { Icon } from '../../components/Icon'
import { DashboardGuidedTour } from './DashboardGuidedTour'
import './cotec.css'

const shortcuts = [
  { icon: 'analytics', title: 'Acompanhar investimentos', href: '#indicadores' },
  { icon: 'construction', title: 'Consultar obras em execução', href: '#obras', status: 'Em execução' },
  { icon: 'opened', title: 'Consultar obras inauguradas', href: '#obras', status: 'Inaugurada' },
  { icon: 'requests', title: 'Consultar pleitos', href: '#pleitos' },
] as const

function openWorks(worksStatus: string) {
  window.location.hash = 'obras'
  window.history.replaceState({ ...window.history.state, worksStatus }, '')
}

function CotecAssistantPanel({ close, start }: { close: () => void; start: () => void }) {
  return (
    <section id="cotec-panel" aria-label="Assistente COTEC" className="cotec-card cotec-panel">
      <button className="cotec-close" onClick={close} aria-label="Recolher assistente">×</button>
      <h2>Assistente COTEC</h2>
      <small>Assistente do Painel de Obras</small>
      <p>Olá! Como posso ajudar na sua consulta?</p>
      {shortcuts.map(item => 'status' in item
        ? <button key={item.title} onClick={() => openWorks(item.status)}><Icon name={item.icon} />{item.title}</button>
        : <a key={item.title} href={item.href}><Icon name={item.icon} />{item.title}</a>)}
      <button onClick={start}><Icon name="info" />Conhecer o Painel de Obras</button>
    </section>
  )
}

export function CotecAssistant() {
  const [mode, setMode] = useState<'closed' | 'panel' | 'tour'>('closed')
  const trigger = useRef<HTMLButtonElement>(null)
  const open = mode === 'panel'

  useLayoutEffect(() => {
    if (!open) return
    const panel = document.getElementById('cotec-panel')!
    panel.querySelector('button')?.focus({ preventScroll: true })
    panel.scrollIntoView({ block: 'nearest' })
    if (matchMedia('(max-width: 43rem)').matches) trigger.current?.scrollIntoView({ block: 'nearest' })
  }, [open])

  function close() {
    setMode('closed')
    trigger.current?.focus()
  }

  return (
    <div className="cotec" onKeyDown={event => {
      if (open && event.key === 'Escape') close()
    }} onBlur={event => {
      if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMode('closed')
    }}>
      <button ref={trigger} aria-label="Assistente COTEC" title="Assistente COTEC" className="cotec-trigger" aria-expanded={open} aria-controls="cotec-panel"
        onClick={() => open ? close() : setMode('panel')}>
        <img src={mascot} alt="" width="1081" height="1455" />
        <span>Assistente <strong>COTEC</strong></span>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 3v-3a2 2 0 0 1-1-2V6a2 2 0 0 1 2-2Z" />
          <path d="M7 11h2m2 0h2m2 0h2" />
        </svg>
      </button>
      <div inert={!open} className="cotec-layer">
        <CotecAssistantPanel close={close} start={() => setMode('tour')} />
      </div>
      {mode === 'tour' && <DashboardGuidedTour close={close} />}
    </div>
  )
}
