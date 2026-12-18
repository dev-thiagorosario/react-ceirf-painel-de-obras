import { useEffect, useState } from 'react'
import type { WorksQuery, WorksResult, WorksSource } from './worksSource'

type Request = {
  query: WorksQuery
  source: WorksSource
  attempt: number
  data?: WorksResult
  failed: boolean
}

export function useWorks(source: WorksSource, query: WorksQuery) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<Request>()

  useEffect(() => {
    const controller = new AbortController()
    const request = { source, query, attempt }
    async function load() {
      try {
        const data = await source.load(query, controller.signal)
        if (!controller.signal.aborted) setResult({ ...request, data, failed: false })
      } catch {
        if (!controller.signal.aborted) setResult(previous => ({
          ...request, data: previous?.source === source ? previous.data : undefined, failed: true,
        }))
      }
    }
    const timer = window.setTimeout(load, query.search.trim() ? 320 : 0)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [source, query, attempt])

  const current = result?.source === source && result.query === query && result.attempt === attempt
  return {
    data: current && !result.failed ? result.data : undefined,
    previous: result?.source === source ? result.data : undefined,
    status: current ? result.failed ? 'error' as const : 'ready' as const : 'loading' as const,
    retry: () => setAttempt(value => value + 1),
  }
}
