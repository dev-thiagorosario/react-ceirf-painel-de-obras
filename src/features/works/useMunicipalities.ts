import { cityKey } from './apiWorksSource'
import { useEffect, useState } from 'react'

export type Municipality = { id: string; name: string; path: string; center: [number, number] }

export function useMunicipalities() {
  const [shapes, setShapes] = useState<Municipality[]>()
  const [attempt, setAttempt] = useState(0)
  const [failedAttempt, setFailedAttempt] = useState(-1)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}territorio/bahia-ibge.json`, { signal: controller.signal })
        if (!response.ok) throw new Error('Malha municipal indisponível')
        const data: Municipality[] = await response.json()
        if (!controller.signal.aborted) setShapes(data.map(shape => ({ ...shape, id: cityKey(shape.name) })))
      } catch {
        if (!controller.signal.aborted) setFailedAttempt(attempt)
      }
    }
    void load()
    return () => controller.abort()
  }, [attempt])

  return { shapes, failed: attempt === failedAttempt, retry: () => setAttempt(value => value + 1) }
}
