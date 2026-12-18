import type { ForceId } from '../investments/investmentsSource'

export type Work = {
  id: string
  item: number | null
  contract: string | null
  biddingSei: string | null
  municipalityId: string | null
  municipality: string | null
  force: string | null
  status: string | null
  stage: string | null
  territory: string | null
  currentBrl: `${number}` | null
  paidBrl: `${number}` | null
  balanceBrl: `${number}` | null
}

export const filterFields = {
  stage: 'Etapa',
  contract: 'Contrato',
  municipalityId: 'Município',
  territory: 'Território de Identidade',
  force: 'Força',
  status: 'Status da obra',
} as const

export type FilterField = keyof typeof filterFields
export type Filters = Partial<Record<FilterField, string>>
export type FilterOption = { value: string; label: string }
export type SortField = Exclude<keyof Work, 'id' | 'municipalityId' | 'stage' | 'territory'>
export type Sort = { field: SortField; direction: 'asc' | 'desc' }

export type WorksQuery = { filters: Filters; search: string; sort: Sort; page: number; pageSize: number }
export type TerritorySummary = {
  name: string
  territory: string | null
  count: number
  forces: ForceId[]
}

export type WorksResult = {
  rows: Work[]
  count: number
  lastPage: number
  options: Record<FilterField, FilterOption[]>
  municipalities: Partial<Record<string, TerritorySummary>>
  totals?: Pick<Work, 'currentBrl' | 'paidBrl' | 'balanceBrl'>
}

export interface WorksSource {
  load(query: WorksQuery, signal: AbortSignal): Promise<WorksResult>
}
