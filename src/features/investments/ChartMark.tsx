type ChartMarkProps = {
  value: number | null | undefined
  scale: (value: number) => number
  className?: string
}

export function ChartMark({ value, scale, className = '' }: ChartMarkProps) {
  const zero = scale(0)
  const position = value == null ? zero : scale(value)
  return (
    <span className={`chart-track ${className}`} aria-hidden="true">
      {value != null && zero > 0 && (
        <span className="chart-origin" style={{ insetInlineStart: `min(${zero}%, calc(100% - 2px))` }} />
      )}
      {value != null && (
        <span className="chart-fill" data-zero={value === 0 || undefined} data-negative={value < 0 || undefined}
          style={{ insetInlineStart: `min(${Math.min(zero, position)}%, calc(100% - 2px))`, inlineSize: `${Math.abs(position - zero)}%` }} />
      )}
    </span>
  )
}
