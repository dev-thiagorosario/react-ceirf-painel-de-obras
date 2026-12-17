import { useLayoutEffect, useRef, useState } from 'react'

const steps = [
  ['Visão Geral', '.overview-title', 'Aqui você acompanha os principais indicadores operacionais e financeiros da CEIRF.'],
  ['Indicadores operacionais', '.overview-metric:not(.metric-investedBrl)', 'Confira o total de pleitos e quantas obras estão aptas a inaugurar, já foram inauguradas ou estão em execução.'],
  ['Investimento geral', '.metric-investedBrl', 'Valor investido mostra o total aplicado nas obras do painel. Para explorar a distribuição, acesse Indicadores e Investimentos.'],
  ['Navegação', '.dashboard-nav', 'Em Indicadores e Investimentos, compare os valores investidos. Em Obras, consulte o mapa e os contratos. Em Pleitos, pesquise as solicitações.'],
]

export function DashboardGuidedTour({ close }: { close: () => void }) {
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const [title, selector, description] = steps[index]
  const last = index === steps.length - 1

  function finish() {
    dialog.current?.close()
    close()
  }

  useLayoutEffect(() => {
    const card = dialog.current!
    card.showModal()
    return () => card.close()
  }, [])

  useLayoutEffect(() => {
    const card = dialog.current!
    if (index === 0) card.querySelector<HTMLButtonElement>('button:last-child')?.focus()
    const root = card.closest('.overview')!
    const targets = root.querySelectorAll(selector)
    targets.forEach(node => node.classList.add('cotec-highlight'))
    function reveal() {
      targets[0].scrollIntoView({
        block: index === 2 ? 'end' : 'start',
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
    }
    reveal()
    window.addEventListener('resize', reveal)
    return () => {
      window.removeEventListener('resize', reveal)
      targets.forEach(node => node.classList.remove('cotec-highlight'))
    }
  }, [index, selector])

  return (
    <dialog ref={dialog} className="cotec-card cotec-tour" data-step={index}
      aria-labelledby="tour-heading" onCancel={finish}>
      <div aria-live="polite" aria-atomic="true">
        <small>Assistente COTEC · {index + 1} de {steps.length}</small>
        <h2 id="tour-heading">{title}</h2>
        <p>{description}</p>
      </div>
      <footer>
        <button onClick={finish}>Pular apresentação</button>
        {index > 0 && <button onClick={() => setIndex(index - 1)}>Anterior</button>}
        <button key="next" onClick={() => last ? finish() : setIndex(index + 1)}>{last ? 'Finalizar' : 'Próximo'}</button>
      </footer>
    </dialog>
  )
}
