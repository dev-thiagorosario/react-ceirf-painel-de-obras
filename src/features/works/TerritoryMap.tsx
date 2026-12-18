import { memo, useRef, useState, type PointerEvent } from 'react'
import { Icon } from '../../components/Icon'
import { WorkForce } from './WorkForce'
import type { Municipality } from './useMunicipalities'
import type { Work, WorksResult } from './worksSource'

const width = 450
const height = 500
const initial = { x: width / 2, y: height / 2, zoom: 1 }
type Camera = typeof initial
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const bounded = (camera: Camera) => ({
  ...camera,
  x: clamp(camera.x, width / (2 * camera.zoom), width - width / (2 * camera.zoom)),
  y: clamp(camera.y, height / (2 * camera.zoom), height - height / (2 * camera.zoom)),
})

type Props = {
  shapes?: Municipality[]
  failed: boolean
  summaries?: WorksResult['municipalities']
  municipalityId?: string
  selectedWork?: Work
  onSelect: (id: string) => void
  onRemove: () => void
  retry: () => void
}

const MunicipalPaths = memo(function MunicipalPaths({ shapes, summaries, filtered, highlighted }: {
  shapes: Municipality[]
  summaries: Props['summaries']
  filtered?: string
  highlighted?: string | null
}) {
  return shapes.map(({ id, path }) => (
    <path key={id} d={path} data-municipality={id} className="works-municipality"
      data-state={id === (highlighted ?? filtered) ? 'selected' : summaries?.[id] ? 'active' : 'idle'}
      fillRule="evenodd" vectorEffect="non-scaling-stroke" />
  ))
})

export function TerritoryMap({ shapes, failed, summaries, municipalityId, selectedWork, onSelect, onRemove, retry }: Props) {
  const [camera, setCamera] = useState<Camera>(initial)
  const [hoverId, setHoverId] = useState<string>()
  const [dragging, setDragging] = useState(false)
  const [focusedWorkId, setFocusedWorkId] = useState<string>()
  const drag = useRef<{ x: number; y: number; id?: string; camera: Camera; scale: number; moved: boolean } | null>(null)
  const highlighted = selectedWork?.municipalityId ?? municipalityId
  const current = shapes?.find(shape => shape.id === highlighted)
  if (selectedWork?.id !== focusedWorkId) {
    setFocusedWorkId(selectedWork?.id)
    if (selectedWork?.municipalityId && current && camera.zoom > 1) {
      setCamera(bounded({ ...camera, x: current.center[0], y: current.center[1] }))
    }
  }
  const hover = shapes?.find(shape => shape.id === hoverId)
  const summary = highlighted ? summaries?.[highlighted] : undefined
  const name = current?.name ?? selectedWork?.municipality ?? summary?.name
  const hoverCount = hover ? summaries?.[hover.id]?.count ?? 0 : 0

  function zoom(delta: number) {
    setCamera(previous => {
      const zoom = clamp(previous.zoom + delta, 1, 5)
      return bounded(previous.zoom === 1 && current
        ? { x: current.center[0], y: current.center[1], zoom }
        : { ...previous, zoom })
    })
  }

  function center() {
    setCamera(current ? bounded({ x: current.center[0], y: current.center[1], zoom: 2.25 }) : initial)
  }

  function pan(dx: number, dy: number) {
    setCamera(previous => bounded({ ...previous, x: previous.x + dx / previous.zoom, y: previous.y + dy / previous.zoom }))
  }

  function municipality(event: PointerEvent<SVGSVGElement>) {
    return (event.target as SVGElement).getAttribute('data-municipality') ?? undefined
  }

  function start(event: PointerEvent<SVGSVGElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const scale = event.currentTarget.getScreenCTM()?.a
    if (!scale) return
    drag.current = { x: event.clientX, y: event.clientY, id: municipality(event), camera, scale, moved: false }
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    if (!event.isPrimary) return
    const gesture = drag.current
    if (!gesture) {
      if (event.pointerType === 'mouse') setHoverId(municipality(event))
      return
    }
    const dx = event.clientX - gesture.x
    const dy = event.clientY - gesture.y
    if (!gesture.moved && Math.hypot(dx, dy) < 5) return
    if (!gesture.moved) {
      gesture.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
      setDragging(true)
      setHoverId(undefined)
    }
    setCamera(bounded({ ...gesture.camera, x: gesture.camera.x - dx / gesture.scale, y: gesture.camera.y - dy / gesture.scale }))
  }

  function stop(event: PointerEvent<SVGSVGElement>, activate: boolean) {
    if (!event.isPrimary) return
    const gesture = drag.current
    drag.current = null
    setDragging(false)
    if (activate && gesture?.id && !gesture.moved && gesture.id === municipality(event)) {
      const target = shapes?.find(shape => shape.id === gesture.id)
      if (target) onSelect(target.id)
    }
  }

  const viewWidth = width / camera.zoom
  const viewHeight = height / camera.zoom

  return (
    <section className="works-panel works-atlas" aria-labelledby="works-atlas-heading">
      <header className="works-panel-header">
        <h2 id="works-atlas-heading">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="6" /><path d="M12 2v5m0 10v5M2 12h5m10 0h5" />
          </svg>
          Mapa da Bahia
        </h2>
        <span className="works-map-count">{Object.keys(summaries ?? {}).length} municípios com obras</span>
      </header>
      <div className="works-map" data-dragging={dragging} onPointerLeave={() => { if (!drag.current?.moved) drag.current = null; setHoverId(undefined) }}>
        {shapes ? (
          <>
            <svg className="works-map-svg" data-zoomed={camera.zoom > 1 || undefined} role="img" aria-label="Malha municipal da Bahia. Use o filtro Município para selecionar pelo teclado."
              viewBox={`${camera.x - viewWidth / 2} ${camera.y - viewHeight / 2} ${viewWidth} ${viewHeight}`}
              onPointerDown={start} onPointerMove={move} onPointerUp={event => stop(event, true)}
              onPointerCancel={event => stop(event, false)} onLostPointerCapture={event => stop(event, false)}>
              <MunicipalPaths shapes={shapes} summaries={summaries} filtered={municipalityId} highlighted={highlighted} />
              {current && <path className="works-map-outline" d={current.path} vectorEffect="non-scaling-stroke" />}
            </svg>
            <div className="works-map-tools" role="group" aria-label="Controle de navegação no mapa"
              onKeyDown={event => {
                const offsets: Record<string, [number, number]> = {
                  ArrowLeft: [-50, 0], ArrowRight: [50, 0], ArrowUp: [0, -50], ArrowDown: [0, 50],
                }
                const offset = offsets[event.key]
                if (!offset) return
                event.preventDefault()
                pan(...offset)
              }}>
              <button className="works-control" type="button" aria-label="Aproximar mapa" onClick={() => zoom(.75)} disabled={camera.zoom === 5}>+</button>
              <button className="works-control" type="button" aria-label="Afastar mapa" onClick={() => zoom(-.75)} disabled={camera.zoom === 1}>−</button>
              <button className="works-control" type="button" aria-label="Centralizar mapa" onClick={center}><Icon name="expand" size={16} /></button>
              <button className="works-control" type="button" aria-label="Restaurar vista da Bahia" onClick={() => setCamera(initial)}><Icon name="refresh" size={16} /></button>
            </div>
            <div className="works-map-key"><i /> Com obras no recorte</div>
            {hover && summaries && !dragging && <div className="works-map-tooltip" role="tooltip">
              <strong>{hover.name}</strong><span>{hoverCount} {hoverCount === 1 ? 'obra' : 'obras'} no recorte</span>
            </div>}
          </>
        ) : <div className="works-map-message" role="status">
          <p>{failed ? 'Malha municipal indisponível.' : 'Carregando malha municipal…'}</p>
          {failed && <button className="works-text-button" type="button" onClick={retry}>Tentar novamente</button>}
        </div>}
      </div>
      <div className="works-territory-detail" aria-live="polite">
        <div>
          <strong>{name ?? (selectedWork ? 'Município não informado' : 'Bahia')}</strong>
          <p>{selectedWork ? `Obra ${selectedWork.item ?? 'sem item'}` : name && !summaries ? 'Contagem indisponível' : name ? `${summary?.count ?? 0} ${summary?.count === 1 ? 'obra' : 'obras'} no município` : 'Selecione um município no mapa.'}
            {(selectedWork?.territory ?? summary?.territory) && ` · ${selectedWork?.territory ?? summary?.territory}`}
          </p>
        </div>
        {(municipalityId || selectedWork) && <button type="button" className="works-control" aria-label="Remover seleção territorial" onClick={onRemove}>×</button>}
        {(selectedWork?.force ? [selectedWork.force] : summary?.forces ?? []).length > 0 && (
          <div className="works-territory-forces">{(selectedWork?.force ? [selectedWork.force] : summary?.forces ?? [])
            .map(force => <WorkForce key={force} id={force} />)}</div>
        )}
      </div>
      <footer className="works-atlas-source"><a href="https://www.ibge.gov.br/geociencias/todos-os-produtos-geociencias/15774-malhas.html">Malha municipal · IBGE</a></footer>
    </section>
  )
}
