import { useEffect, useState } from 'react'
import type { InvestmentsData, InvestmentsSource } from './investmentsSource'

type LoadState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: InvestmentsData }

export function useInvestments(source: InvestmentsSource) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<{ source: InvestmentsSource; attempt: number; state: LoadState }>()

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      let state: LoadState
      try {
        state = { status: 'ready', data: await source.load(controller.signal) }
      } catch {
        state = { status: 'error' }
      }
      if (!controller.signal.aborted) setResult({ source, attempt, state })
    }

    void load()
    return () => controller.abort()
  }, [source, attempt])

  const state: LoadState = result?.source === source && result.attempt === attempt
    ? result.state
    : { status: 'loading' }

  return { state, retry: () => setAttempt((previous) => previous + 1) }
}
