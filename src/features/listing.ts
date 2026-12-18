import { count, decimal, list, object, query, text } from './api.ts'
import type { RequestsQuery } from './requests/requestsSource'
import type { WorksQuery } from './works/worksSource'

const names: Record<string, string> = {
  municipalityId: 'municipality', status: 'build_status', biddingSei: 'sei_bidding',
  currentBrl: 'current_amount', paidBrl: 'paid_amount', balanceBrl: 'balance',
  terrain: 'land_status', land: 'land_regularization', estimatedBrl: 'estimated_amount',
}

export const money = (value: unknown) => value === null ? null : decimal(value)

export function listing<T>(endpoint: 'works' | 'claims', input: WorksQuery | RequestsQuery, signal: AbortSignal,
  parse: (rows: Record<string, unknown>[], options: (key: string) => {label: string; value: string}[], data: Record<string, unknown>) => T) {
  const params = new URLSearchParams({
    page: String(input.page), per_page: String(input.pageSize), include_filter_options: 'true',
  })
  if (input.search.trim()) params.set('search', input.search.trim())
  for (const [key, value] of Object.entries(input.filters)) {
    if (value) params.set(names[key] ?? key, value)
  }
  if (input.sort) {
    params.set('sort_by', names[input.sort.field] ?? input.sort.field)
    params.set('sort_direction', input.sort.direction)
  }
  return query('build-panel/' + endpoint, signal, params, raw => {
    const data = object(raw)
    const page = object(data.pagination)
    if (page.current_page !== input.page || page.per_page !== input.pageSize) throw Error('Página inválida')
    const options = object(data.filter_options)
    const entries = (key: string) => list(options[key]).map(text).map(value => ({ value, label: value }))
    return {
      ...parse(list(data[endpoint]).map(object), entries, data),
      count: count(page.total), lastPage: Math.max(1, count(page.last_page)),
    }
  })
}
