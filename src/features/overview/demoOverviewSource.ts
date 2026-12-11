import type { OverviewData, OverviewScope, OverviewSource } from './overviewSource'

// Cenários fictícios independentes da fonte oficial.
const fixtures: Record<OverviewScope, OverviewData> = {
  consolidated: {
    worksTotal: 133,
    indicators: { requests: 126, inProgress: 42, readyToOpen: 18, opened: 73, investedBrl: 184625390.72 },
  },
  pmba: {
    worksTotal: 65,
    indicators: { requests: 56, inProgress: 21, readyToOpen: 8, opened: 36, investedBrl: 91684220.35 },
  },
  pcba: {
    worksTotal: 37,
    indicators: { requests: 38, inProgress: 12, readyToOpen: 5, opened: 20, investedBrl: 51316780.24 },
  },
  cbmba: {
    worksTotal: 21,
    indicators: { requests: 21, inProgress: 6, readyToOpen: 4, opened: 11, investedBrl: 30421614.13 },
  },
  dptba: {
    worksTotal: 10,
    indicators: { requests: 11, inProgress: 3, readyToOpen: 1, opened: 6, investedBrl: 11202776 },
  },
}

export const demoOverviewSource: OverviewSource = {
  mode: 'demo',
  institutions: ['pmba', 'pcba', 'cbmba', 'dptba'],
  async load(signal, scope) {
    signal.throwIfAborted()
    return fixtures[scope]
  },
}
