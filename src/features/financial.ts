import { decimal, object, query, text } from './api.ts'
import type { Scope } from './investments/investmentsSource'

export const fields = {
  initialBrl: 'total_initial_amount',
  currentBrl: 'total_current_amount',
  amendedBrl: 'total_addendum_amount',
  paidBrl: 'total_invested_amount',
  balanceBrl: 'total_amount_to_pay',
} as const

export function forceParams(scope: Scope) {
  const params = new URLSearchParams()
  const ids = [...new Set(scope ?? [])].sort()
  for (const id of ids) params.append(ids.length === 1 ? 'force' : 'force[]', id)
  return params
}

export function total(key: keyof typeof fields, signal: AbortSignal, scope: Scope = null) {
  const field = fields[key]
  return query('financial/' + field.replaceAll('_', '-'), signal, forceParams(scope), raw => {
    const data = object(raw)
    const partial = object(data.meta).partial_coverage
    if (typeof partial !== 'boolean') throw Error('Cobertura inválida')
    return { value: Number(decimal(data[field])), formatted: text(data[field + '_formatted']), partial }
  })
}
