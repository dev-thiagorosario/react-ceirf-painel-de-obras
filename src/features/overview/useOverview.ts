import { useEffect, useState } from 'react'
import type { OverviewData, OverviewScope, OverviewSource } from './overviewSource'

type OverviewState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: OverviewData }

export function useOverview(source: OverviewSource, scope: OverviewScope, enabled = true) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<{
    source: OverviewSource
    scope: OverviewScope
    attempt: number
    state: OverviewState
  }>()

  useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()

    async function load() {
      let state: OverviewState
      try {
        state = { status: 'ready', data: await source.load(controller.signal, scope) }
      } catch {
        state = { status: 'error' }
      }

      if (!controller.signal.aborted) setResult({ source, scope, attempt, state })
    }

    void load()
    return () => controller.abort()
  }, [source, scope, attempt, enabled])

  const state: OverviewState = result?.source === source && result.scope === scope && result.attempt === attempt
    ? result.state
    : { status: 'loading' }

  return { state, retry: () => setAttempt((previous) => previous + 1) }
}
