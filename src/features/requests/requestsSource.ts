export type RequestRecord = {
  id: string
  municipality: string | null
  force: string | null
  typology: string | null
  observation: string | null
  requestSei: string | null
  inspection: string | null
  reportSei: string | null
  terrain: string | null
  land: string | null
  environmental: string | null
  estimatedBrl: `${number}` | null
}

export const filterFields = {
  municipality: 'Município',
  force: 'Força',
  typology: 'Tipologia',
  inspection: 'Vistoria',
  terrain: 'Status do terreno',
  land: 'Regularização fundiária',
  environmental: 'Ambiental',
} as const

export type FilterField = keyof typeof filterFields
export type RequestFilters = Partial<Record<FilterField, string>>
export type RequestSortField = 'municipality' | 'force' | 'typology' | 'inspection' | 'estimatedBrl'

export type RequestsQuery = {
  filters: RequestFilters
  search: string
  sort?: { field: RequestSortField; direction: 'asc' | 'desc' }
  page: number
  pageSize: number
}

export type RequestsResult = {
  rows: readonly RequestRecord[]
  count: number
  lastPage: number
  options: Record<FilterField, readonly { value: string; label: string }[]>
}

export interface RequestsSource {
  load(query: RequestsQuery, signal: AbortSignal): Promise<RequestsResult>
}
