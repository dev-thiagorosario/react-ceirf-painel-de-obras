export interface FinancialPoint {
  id: string
  label: string
  position: number
  amounts: readonly [number | null, number | null]
  details?: readonly { label: string; value: string }[]
}

export function financialAxis(points: readonly Pick<FinancialPoint, "amounts">[]) {
  let minimum = 0
  let maximum = 0

  for (const point of points) {
    for (const amount of point.amounts) {
      if (amount == null) continue
      minimum = Math.min(minimum, amount)
      maximum = Math.max(maximum, amount)
    }
  }

  if (minimum === maximum) maximum = 1
  const interval = (maximum - minimum) / 4
  const magnitude = 10 ** Math.floor(Math.log10(interval))
  const factor = [1, 2, 2.5, 5, 10].find((value) => value * magnitude >= interval) ?? 10
  const step = factor * magnitude
  const first = Math.floor(minimum / step)
  const last = Math.ceil(maximum / step)
  const ticks = Array.from({ length: last - first + 1 }, (_, index) =>
    Number(((first + index) * step).toPrecision(12)),
  )

  return { ticks, minimum: ticks[0], maximum: ticks[ticks.length - 1] }
}

export function lineSegments(values: readonly (readonly [number, number] | null)[]) {
  const segments: (readonly [number, number])[][] = []
  let segment: (readonly [number, number])[] = []
  for (const value of values) {
    if (value) {
      if (!segment.length) segments.push(segment)
      segment.push(value)
    } else {
      segment = []
    }
  }
  return segments
}

export function trace(points: readonly (readonly [number, number])[]) {
  return points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
}

export function chartBounds(width: number) {
  return { left: width < 440 ? 73 : 90, right: Math.max(100, width) - (width < 440 ? 24 : 38) }
}

export function horizontalPosition(points: readonly FinancialPoint[], position: number, width: number) {
  const { left, right } = chartBounds(width)
  const first = points[0].position
  const last = points[points.length - 1].position
  return first === last ? (left + right) / 2 : left + ((position - first) / (last - first)) * (right - left)
}

export function visibleTickLabels(points: readonly FinancialPoint[], x: readonly number[], width: number) {
  const spacing = 62
  const limit = width < 440 ? 8 : 14
  const labels: (string | null)[] = points.map(() => null)
  const last = points.length - 1
  let previous = -Infinity

  for (const [index, point] of points.entries()) {
    if (x[index] - previous < spacing || (index > 0 && index < last && x[last] - x[index] < spacing)) continue
    previous = x[index]
    const label = point.label.replace(/^Contrato +(?=\d)/i, '')
    labels[index] = label.length > limit ? '…' + label.slice(1 - limit) : label
  }
  return labels
}
