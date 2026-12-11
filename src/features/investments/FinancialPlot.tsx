import { useEffect, useId, useRef, useState } from 'react'
import { chartBounds, horizontalPosition, lineSegments, trace, visibleTickLabels, type financialAxis, type FinancialPoint } from './financialChartModel'

const tickFormat = new Intl.NumberFormat('pt-BR', {
  notation: 'compact', maximumFractionDigits: 3,
})

type FinancialPlotProps = {
  width: number
  height: number
  points: readonly FinancialPoint[]
  active: number
  emphasis: number | null
  fill: boolean
  axis: ReturnType<typeof financialAxis>
}

export function FinancialPlot({ width, height, points, active, emphasis, fill, axis }: FinancialPlotProps) {
  const id = useId()
  const svg = useRef<SVGSVGElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = svg.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setVisible(true)
      observer.disconnect()
    }, { threshold: .24 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const compact = height < 200
  const top = compact ? 23 : 29
  const bottom = height - (compact ? 26 : 37)
  const { left, right } = chartBounds(width)
  const y = (value: number) => bottom - (value - axis.minimum) / (axis.maximum - axis.minimum) * (bottom - top)
  const x = points.map(({ position }) => horizontalPosition(points, position, width))
  const paths = ([0, 1] as const).map((index) =>
    lineSegments(points.map(({ amounts }, pointIndex) => {
      const amount = amounts[index]
      return amount == null ? null : [x[pointIndex], y(amount)] as const
    })),
  )
  const visibleLabels = visibleTickLabels(points, x, width)
  const activeAmounts = points[active].amounts
  const [first, second] = activeAmounts

  return (
    <svg ref={svg} className="financial-svg" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="var(--overview-gold)" stopOpacity=".22" />
          <stop offset="1" stopColor="var(--overview-gold)" stopOpacity=".015" />
        </linearGradient>
      </defs>
      <text className="financial-unit" x={left - 9} y="14" textAnchor="end">R$</text>
      {axis.ticks.map((value) => (
        <g key={value}>
          <line className={value === 0 ? 'financial-zero' : 'financial-grid'} x1={left} x2={right} y1={y(value)} y2={y(value)} />
          <text x={left - 9} y={y(value)} dy=".32em" textAnchor="end">{tickFormat.format(value)}</text>
        </g>
      ))}
      <line className="financial-grid" x1={left} x2={left} y1={top} y2={bottom} />
      {visibleLabels.map((label, index) => label && (
        <g key={points[index].id}>
          <line className="financial-grid" x1={x[index]} x2={x[index]} y1={bottom} y2={bottom + 5} />
          <text className="financial-category" x={x[index]} y={bottom + 20} textAnchor="middle">{label}</text>
        </g>
      ))}
      <line className="financial-crosshair" x1={x[active]} x2={x[active]} y1={top} y2={bottom} />
      <g className={visible ? 'financial-reveal' : undefined}>
        {paths.map((segments, index) => (
          <g key={index} className={`financial-series financial-series-${index}`}
            data-dimmed={emphasis != null && emphasis !== index || undefined}>
            {segments.map((segment) => {
              const path = trace(segment)
              const [start] = segment[0]
              const [end] = segment[segment.length - 1]
              return (
                <g key={start}>
                  {fill && index === 1 && segment.length > 1 && (
                    <path d={`${path} L${end},${y(0)} L${start},${y(0)} Z`} fill={`url(#${id})`} />
                  )}
                  <path className="financial-trace" d={path} />
                  {segment.map(([cx, cy]) => (
                    <circle className="financial-node" key={cx} cx={cx} cy={cy} r={index === 0 ? 3.3 : 2.3} />
                  ))}
                </g>
              )
            })}
          </g>
        ))}
      </g>
      {first != null && second != null && first !== second && (
        <line className="financial-gap" x1={x[active]} x2={x[active]} y1={y(first)} y2={y(second)} />
      )}
      {activeAmounts.map((amount, index) => amount != null && (
        <circle key={index} className={`financial-active financial-series-${index}`}
          data-dimmed={emphasis != null && emphasis !== index || undefined}
          cx={x[active]} cy={y(amount)} r={index === 0 ? 6.5 : 4.5} />
      ))}
    </svg>
  )
}
