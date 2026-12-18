import { count, list, nullable, object, text } from '../api.ts'
import { listing, money } from '../listing.ts'
import type { WorksSource } from './worksSource'

export function cityKey(name: string) {
  return name.normalize('NFD').replace(/\p{M}/gu, '').toUpperCase().trim()
}

export const apiWorksSource: WorksSource = {
  load: (input, signal) => listing('works', input, signal, (records, options, data) => {
    const duplicates = new Map<string, number>()
    const rows = records.map(row => {
      const municipality = nullable(row.municipality)
      const work = {
        item: row.item === null ? null : count(row.item), municipality,
        municipalityId: municipality && cityKey(municipality), force: nullable(row.force),
        contract: nullable(row.contract), biddingSei: nullable(row.sei_bidding), status: nullable(row.build_status),
        stage: null, territory: null,
        currentBrl: money(row.current_amount), paidBrl: money(row.paid_amount), balanceBrl: money(row.balance),
      }
      // The endpoint can repeat item and contract and does not expose a row ID.
      const key = JSON.stringify([work.item, municipality, work.force, work.contract, work.biddingSei])
      const index = duplicates.get(key) ?? 0
      duplicates.set(key, index + 1)
      return { ...work, id: key + ':' + index }
    })
    const municipalities = Object.fromEntries(list(data.municipalities).map(object).map(city => {
      const name = text(city.municipality)
      return [cityKey(name), { name, count: count(city.total_works), forces: [], territory: null }]
    }))
    return { rows, municipalities, options: {
      stage: options('stages'), contract: options('contracts'), municipalityId: options('municipalities'),
      territory: options('territories'), force: options('forces'), status: options('build_statuses'),
    } }
  }),
}
