import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { Icon } from '../../components/Icon'
import { financialAxis, horizontalPosition, type FinancialPoint } from './financialChartModel'
import { FinancialPlot } from './FinancialPlot'
import { formatValue } from './investmentFormats'

type FinancialLineChartProps = {
  title: string
  description: string
  axisLabel: string
  labels: readonly [string, string]
  points: readonly FinancialPoint[]
  fill?: boolean
  demo?: boolean
}

export function FinancialLineChart({
  title, description, axisLabel, labels, points, fill = false, demo = false,
}: FinancialLineChartProps) {
  const id = useId()
  const frame = useRef<HTMLDivElement>(null)
  const [{ width, height }, setPlotSize] = useState({ width: 0, height: 0 })
  const [start, setStart] = useState(0)
  const [selected, setSelected] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const [emphasis, setEmphasis] = useState<number | null>(null)
  const [showDetails, setShowDetails] = useState(false)
  const axis = useMemo(() => financialAxis(points), [points])
  const hasData = useMemo(() => points.some(({ amounts }) => amounts.some((amount) => amount != null)), [points])
  const hasDetails = useMemo(() => points.some(({ details }) => details?.length), [points])

  useEffect(() => {
    const element = frame.current
    if (!element) return
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setPlotSize({ width: Math.floor(contentRect.width), height: contentRect.height })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [hasData])

  const capacity = Math.max(4, Math.floor((width - 96) / 51) + 1)
  const lastStart = Math.max(0, points.length - capacity)
  const first = Math.min(start, lastStart)
  const visible = points.slice(first, first + capacity)
  const last = first + visible.length - 1
  const focus = Math.max(first, Math.min(last, selected))
  const active = hovered != null && hovered >= first && hovered <= last ? hovered : focus
  const point = points[active]
  const amounts = point?.amounts.map((value) => formatValue(value))
  const focusedPoint = points[focus]
  const detailLabel = focusedPoint && `${focusedPoint.label}. ${labels[0]} ${formatValue(focusedPoint.amounts[0])}. ${labels[1]} ${formatValue(focusedPoint.amounts[1])}.`

  function select(index: number) {
    const next = Math.max(0, Math.min(points.length - 1, index))
    setHovered(null)
    setSelected(next)
    if (next < first) setStart(next)
    if (next > last) setStart(next - capacity + 1)
  }

  function pan(index: number) {
    const next = Math.max(0, Math.min(lastStart, index))
    setHovered(null)
    setStart(next)
    setSelected(Math.max(next, Math.min(next + capacity - 1, focus)))
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    const offsets = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageUp: -capacity, PageDown: capacity }
    const offset = offsets[event.key as keyof typeof offsets]
    if (typeof offset !== 'number' && event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    select(event.key === 'Home' ? 0 : event.key === 'End' ? points.length - 1 : focus + offset)
  }

  function indexAt(clientX: number, element: HTMLDivElement) {
    const x = clientX - element.getBoundingClientRect().left
    let closest = 0
    let distance = Infinity
    for (const [index, candidate] of visible.entries()) {
      const next = Math.abs(horizontalPosition(visible, candidate.position, width) - x)
      if (next >= distance) continue
      distance = next
      closest = index
    }
    return first + closest
  }

  return (
    <section className="investment-panel financial-panel" aria-labelledby={`${id}-title`}>
      <header className="investment-panel-heading financial-heading">
        <div><h2 id={`${id}-title`}>{title}</h2><p>{description}</p></div>
        {demo && <span className="financial-demo"><Icon name="info" size={15} /> Série demonstrativa</span>}
      </header>
      {hasData ? (
        <>
          <div className="financial-legend" role="group" aria-label="Destaque de série">
            {labels.map((label, index) => (
              <button type="button" key={label} className={`financial-series-${index}`}
                aria-pressed={emphasis === index}
                onClick={() => setEmphasis(emphasis === index ? null : index)}>
                <span aria-hidden="true" />{label}
              </button>
            ))}
          </div>
          <div className="financial-plot" ref={frame} tabIndex={0} role="slider"
            aria-label={`Explorar ${axisLabel.toLowerCase()} de ${title}`}
            aria-valuemin={1} aria-valuemax={points.length} aria-valuenow={focus + 1}
            aria-valuetext={detailLabel}
            aria-controls={`${id}-detail`} aria-describedby={`${id}-keys`}
            onKeyDown={handleKey} onFocus={() => setHovered(null)}
            onPointerMove={(event) => {
              if (event.pointerType === 'mouse' && width) setHovered(indexAt(event.clientX, event.currentTarget))
            }}
            onPointerLeave={() => setHovered(null)}
            onClick={(event) => { if (width) select(indexAt(event.clientX, event.currentTarget)) }}>
            {width > 0 && <FinancialPlot width={width} height={height} points={visible} active={active - first}
              axis={axis} emphasis={emphasis} fill={fill} />}
          </div>
          <p id={`${id}-keys`} className="visually-hidden">Use as setas para explorar os valores, Home e End para ir aos extremos.</p>
          {width > 0 && lastStart > 0 && (
            <div className="financial-navigation">
              <span>{axisLabel} <strong>{first + 1}–{last + 1}</strong> de {points.length}</span>
              <button type="button" aria-label="Deslocar gráfico para a esquerda" disabled={first === 0}
                onClick={() => pan(first - Math.max(1, capacity - 1))}><Icon name="chevron" size={16} /></button>
              <input type="range" min={0} max={lastStart} value={first}
                aria-label={`Deslocar janela de ${axisLabel.toLowerCase()}`}
                aria-valuetext={`Mostrando ${first + 1} a ${last + 1} de ${points.length}`}
                onChange={(event) => pan(event.currentTarget.valueAsNumber)} />
              <button type="button" aria-label="Deslocar gráfico para a direita" disabled={first === lastStart}
                onClick={() => pan(first + Math.max(1, capacity - 1))}><Icon name="chevron" size={16} /></button>
            </div>
          )}
          <div id={`${id}-detail`} className="financial-detail">
            <p className="detail-title">{point.label}</p>
            <dl>
              {labels.map((label, index) => (
                <div className={`financial-series-${index}`} key={label}><dt>{label}</dt><dd>{amounts?.[index]}</dd></div>
              ))}
            </dl>
            {hasDetails && (
              <button className="financial-more" type="button" aria-expanded={showDetails} aria-controls={`${id}-more`}
                onClick={() => { setHovered(null); setShowDetails(!showDetails) }}>Detalhes do ponto <Icon name="chevron" size={15} /></button>
            )}
            {hasDetails && (
              <div id={`${id}-more`} className="financial-extra" hidden={!showDetails}>
                {point.details?.length ? <dl>{point.details.map(({ label, value }) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}</dl> : <p className="detail-hint">Sem informações complementares neste ponto.</p>}
              </div>
            )}
          </div>
        </>
      ) : <p className="financial-empty">Sem valores disponíveis para este gráfico.</p>}
    </section>
  )
}
