import { useEffect, useState } from 'react'
import type { RequestsQuery, RequestsResult, RequestsSource } from './requestsSource'

type Response = {
  source: RequestsSource
  query: RequestsQuery
  attempt: number
  data?: RequestsResult
  options?: RequestsResult['options']
}

export function useRequests(source: RequestsSource, query: RequestsQuery) {
  const [attempt, setAttempt] = useState(0)
  const [response, setResponse] = useState<Response>()

  useEffect(() => {
    const controller = new AbortController()
    const request = { source, query, attempt }

    async function load() {
      try {
        const data = await source.load(query, controller.signal)
        if (!controller.signal.aborted) setResponse({ ...request, data, options: data.options })
      } catch {
        if (!controller.signal.aborted) setResponse(previous => ({
          ...request,
          options: previous?.source === source ? previous.options : undefined,
        }))
      }
    }

    const timer = window.setTimeout(load, query.search.trim() ? 320 : 0)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [source, query, attempt])

  const current = response?.source === source && response.query === query && response.attempt === attempt
  return {
    data: current ? response.data : undefined,
    options: response?.source === source ? response.options : undefined,
    status: !current ? 'loading' as const : response.data ? 'ready' as const : 'error' as const,
    retry: () => setAttempt(value => value + 1),
  }
}
