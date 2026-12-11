export interface OverviewIndicators {
  requests: number | null
  readyToOpen: number | null
  opened: number | null
  inProgress: number | null
  investedBrl: number | null
}

export type InstitutionId = 'pmba' | 'pcba' | 'cbmba' | 'dptba'
export type OverviewScope = 'consolidated' | InstitutionId

export interface OverviewData {
  indicators: OverviewIndicators
  /** Deve vir da fonte somente quando as três situações forem mutuamente exclusivas. */
  worksTotal?: number
}

// A implementação da fonte traduz o contrato de transporte para este modelo de apresentação.
export interface OverviewSource {
  mode: 'demo' | 'official'
  institutions?: readonly InstitutionId[]
  load(signal: AbortSignal, scope: OverviewScope): Promise<OverviewData>
}
