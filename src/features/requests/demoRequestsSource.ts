import { forces } from '../investments/forceIdentity'
import { demoRequests } from './demoRequests'
import { filterFields, type FilterField, type RequestsResult, type RequestsSource } from './requestsSource'

const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' })
const fields = Object.keys(filterFields) as FilterField[]
const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const dataset = demoRequests.map(row => ({
  row,
  searchable: normalize([
    row.municipality, row.force, forces.find(force => force.id === row.force)?.name,
    row.typology, row.observation, row.requestSei, row.reportSei,
    row.inspection, row.terrain, row.land, row.environmental,
  ].join(' ')),
}))

function choices(field: FilterField) {
  const values = [...new Set(demoRequests.map(row => row[field]))]
    .filter(value => value != null).sort(collator.compare)
  return values.map(value => ({
    value,
    label: field === 'force' ? forces.find(force => force.id === value)?.name ?? value : value,
  }))
}

const options: RequestsResult['options'] = {
  municipality: choices('municipality'),
  force: choices('force'),
  typology: choices('typology'),
  inspection: choices('inspection'),
  terrain: choices('terrain'),
  land: choices('land'),
  environmental: choices('environmental'),
}

export const demoRequestsSource: RequestsSource = {
  mode: 'demo',
  async load({ filters, search, sort, page, pageSize }, signal) {
    signal.throwIfAborted()
    const terms = normalize(search.trim()).split(/\s+/).filter(Boolean)
    const activeFields = fields.filter(field => filters[field])
    const matches = dataset.filter(({ row, searchable }) =>
      activeFields.every(field => row[field] === filters[field]) &&
      terms.every(term => searchable.includes(term)),
    )

    if (sort) matches.sort(({ row: a }, { row: b }) => {
      const left = a[sort.field]
      const right = b[sort.field]
      if (left == null || right == null) return Number(left == null) - Number(right == null)
      const order = typeof left === 'number' && typeof right === 'number'
        ? left - right : collator.compare(String(left), String(right))
      return sort.direction === 'asc' ? order : -order
    })

    const offset = (page - 1) * pageSize
    return { rows: matches.slice(offset, offset + pageSize).map(({ row }) => row), count: matches.length, options }
  },
}
