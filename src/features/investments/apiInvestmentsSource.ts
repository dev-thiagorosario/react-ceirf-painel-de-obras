import { amount, decimal, count, list, object, query, text } from '../api.ts'
import { fields, forceParams, total } from '../financial.ts'
import type { InvestmentsData, InvestmentsSource, Stage, WorkStatus } from './investmentsSource'

const indicators = 'build-panel/indicators/'
const statuses: WorkStatus[] = ['INAUGURADA', 'EM EXECUÇÃO', 'CONCLUÍDA', 'ENTREGUE',
  'PENDÊNCIA', 'SUPRIMIDA', 'CT. RESCINDIDO', 'SEM INFORMAÇÃO']

function stage(raw: unknown): Stage {
  const row = object(raw)
  const formatted: Stage['formatted'] = {}
  function read(key: keyof typeof fields) {
    const field = fields[key]
    formatted[key] = text(row[field + '_formatted'])
    return Number(decimal(row[field]))
  }
  return { label: text(row.stage_label), initialBrl: read('initialBrl'), currentBrl: read('currentBrl'),
    paidBrl: read('paidBrl'), balanceBrl: read('balanceBrl'), amendedBrl: read('amendedBrl'), formatted }
}

export const apiInvestmentsSource: InvestmentsSource = {
  distribution: signal => query(indicators + 'force-distribution', signal, new URLSearchParams(), raw => {
    const result: InvestmentsData['byForce'] = {}
    for (const row of list(object(raw).forces).map(object)) {
      const id = row.force
      if (id !== 'PM' && id !== 'PC' && id !== 'PC-PM' && id !== 'CBM' && id !== 'DPT' && id !== 'SSP') throw Error('Força inválida')
      result[id] = { requests: count(row.total_claims), estimatedBrl: amount(row.estimated_amount), paidBrl: amount(row.invested_amount) }
    }
    return result
  }),
  totals: {
    initialBrl: (scope, signal) => total('initialBrl', signal, scope),
    currentBrl: (scope, signal) => total('currentBrl', signal, scope),
    amendedBrl: (scope, signal) => total('amendedBrl', signal, scope),
    paidBrl: (scope, signal) => total('paidBrl', signal, scope),
    balanceBrl: (scope, signal) => total('balanceBrl', signal, scope),
  },
  comparison: (_, signal) => query(indicators + 'contract-values', signal, new URLSearchParams(), raw => ({
    dimension: 'contract' as const,
    records: list(object(raw).contracts).map(object).map(row => ({
      id: text(row.contract), label: text(row.contract),
      initialBrl: amount(row.initial_amount), currentBrl: amount(row.current_amount),
    })),
  })),
  stages: (scope, signal) => query('financial/investments-by-stage', signal, forceParams(scope), raw => list(raw).map(stage)),
  works: (scope, signal) => query(indicators + 'builds-by-status', signal, forceParams(scope), raw => {
    const data = object(raw)
    return { total: count(data.total_builds), rows: list(data.statuses).map(object).map(row => {
      const label = statuses.find(status => status === row.status)
      const percent = row.percentage
      if (!label || typeof percent !== 'number' || percent < 0 || percent > 100) throw Error('Situação inválida')
      return { label, count: count(row.total), share: percent / 100 }
    }) }
  }),
}
