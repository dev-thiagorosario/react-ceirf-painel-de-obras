import assert from 'node:assert/strict'
import test from 'node:test'
import { demoInvestmentsSource as source } from '../src/features/investments/demoInvestmentsSource.ts'

const signal = new AbortController().signal
const distribution = await source.distribution(signal)
const forces = ['PC-PM', 'PM', 'PC', 'CBM', 'DPT', 'SSP']
const cents = value => {
  assert.ok(Number.isFinite(value))
  return Math.round(value * 100)
}
const sum = (rows, field) => rows.reduce((n, row) => n + cents(row[field]), 0)

async function snapshot(force) {
  return {
    totals: await source.totals(force, signal),
    stages: await source.stages(force, signal),
    contracts: (await source.comparison(force, signal)).records,
    works: await source.works(force, signal),
  }
}

for (const force of [null, ...forces]) {
  test(force ?? 'Consolidado', async () => {
    const { totals, stages, contracts, works } = await snapshot(force)
    if (force) assert.equal(distribution[force].paidBrl, totals.paidBrl)
    for (const row of [totals, ...stages]) {
      assert.equal(cents(row.initialBrl) + cents(row.amendedBrl), cents(row.currentBrl))
      assert.equal(cents(row.paidBrl) + cents(row.balanceBrl), cents(row.currentBrl))
      assert.ok(row.balanceBrl >= 0)
    }
    for (const key of Object.keys(totals)) assert.equal(sum(stages, key), cents(totals[key]))
    for (const key of ['currentBrl', 'initialBrl']) assert.equal(sum(contracts, key), cents(totals[key]))
    assert.equal(works.rows.length, 8)
    assert.equal(works.rows.reduce((n, row) => n + row.count, 0), works.total)
    for (const row of works.rows) assert.equal(row.share, row.count / works.total)
  })
}

test('As seis forças recompõem os contratos, etapas e situações do consolidado', async () => {
  assert.deepEqual(Object.keys(distribution), forces)
  const all = await snapshot(null)
  const groups = await Promise.all(forces.map(snapshot))
  const records = groups.flatMap(group => group.contracts)
  assert.equal(new Set(records.map(row => row.id)).size, records.length)
  assert.deepEqual(records.sort((a, b) => a.label.localeCompare(b.label)), all.contracts)
  for (const stage of all.stages) {
    const rows = groups.map(group => group.stages.find(row => row.label === stage.label))
    for (const key of Object.keys(all.totals)) assert.equal(sum(rows, key), cents(stage[key]))
  }
  for (const { label, count } of all.works.rows) {
    assert.equal(groups.reduce((n, group) => n + group.works.rows.find(row => row.label === label).count, 0), count)
  }
})
