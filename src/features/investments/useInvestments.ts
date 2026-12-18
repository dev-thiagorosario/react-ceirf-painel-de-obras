import { useCallback, useEffect, useState } from 'react'
import type { InvestmentsSource, Scope, ScopedLoader } from './investmentsSource'

export type Query<T> = {
  data?: T
  status: 'loading' | 'ready' | 'error' | 'unavailable'
  retry: () => void
}

function useQuery<T>(load?: ScopedLoader<T>, force: Scope = null): Query<T> {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<{
    load: ScopedLoader<T>
    attempt: number
    force: Scope
    data?: T
    status: Query<T>['status']
  }>()

  useEffect(() => {
    if (!load) return
    const controller = new AbortController()
    const { signal } = controller
    const request = { load, force, attempt }
    const timer = window.setTimeout(async () => {
      if (signal.aborted) return
      try {
        const data = await load(force, signal)
        if (!signal.aborted) setResult({ ...request, data, status: data ? 'ready' : 'unavailable' })
      } catch {
        if (!signal.aborted) setResult({ ...request, status: 'error' })
      }
    }, force ? 220 : 0)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [load, force, attempt])

  const retry = () => setAttempt((previous) => previous + 1)
  if (!load) return { status: 'unavailable', retry }
  if (result?.load !== load || result.force !== force || result.attempt !== attempt) {
    return { status: 'loading', retry }
  }
  return { status: result.status, data: result.data, retry }
}

export function useInvestments(source: InvestmentsSource, force: Scope) {
  const distribution = useCallback((_: Scope, signal: AbortSignal) => source.distribution(signal), [source])
  return {
    totals: {
      initialBrl: useQuery(source.totals.initialBrl, force),
      currentBrl: useQuery(source.totals.currentBrl, force),
      amendedBrl: useQuery(source.totals.amendedBrl, force),
      paidBrl: useQuery(source.totals.paidBrl, force),
      balanceBrl: useQuery(source.totals.balanceBrl, force),
    },
    comparison: useQuery(source.comparison),
    stages: useQuery(source.stages, force),
    works: useQuery(source.works, force),
    distribution: useQuery(distribution),
  }
}
