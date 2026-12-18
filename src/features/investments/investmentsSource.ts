export type ForceId = 'PC-PM' | 'PM' | 'PC' | 'CBM' | 'DPT' | 'SSP'

export interface ForceIndicators {
  requests: number | null
  estimatedBrl: number | null
  paidBrl: number | null
}

export interface InvestmentTotals {
  initialBrl: number | null
  amendedBrl: number | null
  currentBrl: number | null
  paidBrl: number | null
  balanceBrl: number | null
}

export interface InvestmentComparison {
  id: string
  label: string
  initialBrl: number | null
  currentBrl: number | null
  differenceBrl?: number | null
}

export type Stage = InvestmentTotals & { label: string; formatted: Partial<Record<keyof InvestmentTotals, string>> }
export type FinancialMetric = { value: number; formatted: string; partial: boolean }

export type WorkStatus = 'INAUGURADA' | 'EM EXECUÇÃO' | 'CONCLUÍDA' | 'ENTREGUE'
  | 'PENDÊNCIA' | 'SUPRIMIDA' | 'CT. RESCINDIDO' | 'SEM INFORMAÇÃO'

export interface StatusDistribution {
  total: number
  rows: readonly { label: WorkStatus; count: number; share: number }[]
}

export interface InvestmentsData {
  totals: InvestmentTotals
  byForce: Partial<Record<ForceId, ForceIndicators>>
  comparison: {
    dimension: 'contract' | 'work' | 'record'
    records: readonly InvestmentComparison[]
  }
  stages: readonly Stage[]
  works: StatusDistribution
}

// A fonte adapta o transporte oficial a este modelo, com valores em reais e agregações da origem.
export interface InvestmentsSource {
  distribution(signal: AbortSignal): Promise<InvestmentsData['byForce']>
  totals: Record<keyof InvestmentTotals, ScopedLoader<FinancialMetric>>
  comparison: ScopedLoader<InvestmentsData['comparison']>
  stages: ScopedLoader<InvestmentsData['stages']>
  works: ScopedLoader<StatusDistribution>
}

export type Scope = readonly ForceId[] | null

export type ScopedLoader<T> = (force: Scope, signal: AbortSignal) => Promise<T | undefined>

export interface ForceSelection {
  selected: Scope
  onSelect: (force: Scope) => void
}
