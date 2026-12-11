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

export interface FinancialPeriod {
  /** Data de referência ISO (AAAA-MM-DD), sem horário. */
  date: string
  label: string
  plannedAccumulatedBrl: number | null
  actualAccumulatedBrl: number | null
  plannedPeriodBrl?: number | null
  actualPeriodBrl?: number | null
  deviationBrl?: number | null
  executionPercent?: number | null
}

export interface FinancialCurve {
  /** Períodos consolidados por data, em ordem cronológica crescente. */
  periods: readonly FinancialPeriod[]
}

export interface InvestmentsData {
  totals: InvestmentTotals
  byForce: Partial<Record<ForceId, ForceIndicators>>
  comparison: {
    dimension: 'contract' | 'work' | 'record'
    records: readonly InvestmentComparison[]
  }
  financialCurve?: FinancialCurve
}

// A fonte adapta o transporte oficial a este modelo, com valores em reais e agregações da origem.
export interface InvestmentsSource {
  mode: 'demo' | 'official'
  load(signal: AbortSignal): Promise<InvestmentsData>
}
