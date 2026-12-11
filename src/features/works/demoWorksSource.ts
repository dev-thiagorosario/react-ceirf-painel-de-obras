import { forces } from '../investments/forceIdentity'
import { demoWorks } from './demoWorks'
import { filterFields, type FilterField, type FilterOption, type TerritorySummary, type WorksSource } from './worksSource'

const fields = Object.keys(filterFields) as FilterField[]
const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' })
const normalize = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

function optionsFor(field: FilterField): FilterOption[] {
  const options = new Map<string, string>()
  for (const row of demoWorks) {
    const value = row[field]
    if (value == null) continue
    const label = field === 'municipalityId' ? row.municipality
      : field === 'force' ? forces.find(force => force.id === value)?.name : value
    options.set(value, label ?? value)
  }
  return Array.from(options, ([value, label]) => ({ value, label })).sort((a, b) => collator.compare(a.label, b.label))
}

const options = Object.fromEntries(fields.map(field => [field, optionsFor(field)])) as Record<FilterField, FilterOption[]>

export const demoWorksSource: WorksSource = {
  mode: 'demo',
  async load({ filters, search, sort, page, pageSize }, signal) {
    signal.throwIfAborted()
    const terms = normalize(search).trim().split(/\s+/)
    const matching = demoWorks.filter(row => {
      if (!fields.every(field => field === 'municipalityId' || !filters[field] || row[field] === filters[field])) return false
      const searchable = normalize([row.item, row.contract, row.biddingSei, row.municipality].join(' '))
      return terms.every(term => searchable.includes(term))
    })
    const municipalities: Record<string, TerritorySummary> = {}
    for (const row of matching) {
      if (!row.municipalityId || !row.municipality) continue
      const summary = municipalities[row.municipalityId] ??= {
        name: row.municipality, territory: row.territory, count: 0, forces: [],
      }
      summary.count++
      if (row.force && !summary.forces.includes(row.force)) summary.forces.push(row.force)
    }

    const rows = matching.filter(row => !filters.municipalityId || row.municipalityId === filters.municipalityId)
    rows.sort((a, b) => {
      const first = a[sort.field]
      const second = b[sort.field]
      if (first == null || second == null) return Number(first == null) - Number(second == null)
      const comparison = typeof first === 'number' && typeof second === 'number'
        ? first - second : collator.compare(String(first), String(second))
      return comparison * (sort.direction === 'asc' ? 1 : -1) || a.item - b.item
    })

    const start = (page - 1) * pageSize
    return { rows: rows.slice(start, start + pageSize), count: rows.length, options, municipalities }
  },
}
