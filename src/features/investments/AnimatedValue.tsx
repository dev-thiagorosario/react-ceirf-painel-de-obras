import { useLayoutEffect, useRef } from 'react'
import { formatValue } from './investmentFormats'

export function AnimatedValue({ value, money = true }: { value: number; money?: boolean }) {
  const element = useRef<HTMLSpanElement>(null)
  const current = useRef(value)
  const target = formatValue(value, money)

  useLayoutEffect(() => {
    const node = element.current
    if (!node) return
    const from = current.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const start = performance.now()
    let frame = 0
    function update(time: number) {
      if (!node) return
      const t = motion.matches || from === value ? 1 : Math.min(1, Math.max(0, time - start) / 380)
      current.current = t === 1 ? value : value + (from - value) * (1 - t) ** 3
      node.textContent = formatValue(money ? current.current : Math.round(current.current), money)
      if (t < 1) frame = requestAnimationFrame(update)
    }
    update(start)
    return () => cancelAnimationFrame(frame)
  }, [value, money])

  return <><span aria-hidden="true" ref={element} /><span className="visually-hidden">{target}</span></>
}
