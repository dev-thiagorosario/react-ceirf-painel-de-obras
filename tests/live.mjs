// Run explicitly against the local Docker API. Print only endpoint names and validation results.
import { apiOverviewSource as overview } from '../src/features/overview/apiOverviewSource.ts'
import { apiInvestmentsSource as indicators } from '../src/features/investments/apiInvestmentsSource.ts'
import { apiWorksSource as works } from '../src/features/works/apiWorksSource.ts'
import { apiRequestsSource as claims } from '../src/features/requests/apiRequestsSource.ts'
import assert from 'node:assert/strict'

const http = globalThis.fetch
globalThis.fetch = async (path, init) => {
  const response = await http(new URL(path, 'http://localhost:4200'), init)
  console.log(path, response.status)
  return response
}
const signal = new AbortController().signal
const input = { filters: {}, page: 1, pageSize: 24, search: '' }
const checks = {
  overview: async () => assert.ok(Object.values((await overview.load(signal)).indicators).every(Number.isFinite)),
  totals: async () => Promise.all(Object.values(indicators.totals).map(load => load(null, signal))),
  distribution: () => indicators.distribution(signal),
  contracts: () => indicators.comparison(null, signal),
  stages: () => indicators.stages(null, signal),
  statuses: () => indicators.works(null, signal),
  works: () => works.load({ ...input, sort: { field: 'item', direction: 'asc' } }, signal),
  claims: () => claims.load(input, signal),
}
for (const [key, run] of Object.entries(checks)) {
  try { await run() } catch (error) {
    console.error(key, error.message, error.stack.split('\n').slice(1, 4))
    process.exitCode = 1
  }
}
