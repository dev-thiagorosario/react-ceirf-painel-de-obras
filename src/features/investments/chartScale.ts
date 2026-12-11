export function createScale(values: Iterable<number | null | undefined>) {
  let minimum = 0
  let maximum = 0

  for (const value of values) {
    if (value == null) continue
    minimum = Math.min(minimum, value)
    maximum = Math.max(maximum, value)
  }

  const range = maximum - minimum
  return (value: number) => range ? (value - minimum) / range * 100 : 0
}
