import { demoFinancialCurve } from './demoFinancialCurve'
import type { InvestmentsData, InvestmentsSource } from './investmentsSource'

// Dados fictícios para apresentação. Os contratos exibidos são exemplos do conjunto demonstrativo.
const fixture: InvestmentsData = {
  totals: {
    initialBrl: 217884901.82,
    amendedBrl: 29357952.81,
    currentBrl: 247242854.63,
    paidBrl: 184625390.72,
    balanceBrl: 62617463.91,
  },
  byForce: {
    'PC-PM': { requests: 16, estimatedBrl: 41682000, paidBrl: 26683230.21 },
    PM: { requests: 43, estimatedBrl: 112439520.14, paidBrl: 74820124.55 },
    PC: { requests: 32, estimatedBrl: 75602280.92, paidBrl: 45158336.42 },
    CBM: { requests: 19, estimatedBrl: 41893670, paidBrl: 24603002.19 },
    DPT: { requests: 11, estimatedBrl: 21259466.17, paidBrl: 9601374.98 },
    SSP: { requests: 5, estimatedBrl: 9752605.50, paidBrl: 3759322.37 },
  },
  financialCurve: demoFinancialCurve,
  comparison: {
    dimension: 'contract',
    records: [
      { id: 'demo-001', label: 'Contrato 001', initialBrl: 15479223.35, currentBrl: 18510679.96 },
      { id: 'demo-002', label: 'Contrato 002', initialBrl: 12188312.21, currentBrl: 13827983.12 },
      { id: 'demo-003', label: 'Contrato 003', initialBrl: 9926400.14, currentBrl: 9926400.14 },
      { id: 'demo-004', label: 'Contrato 004', initialBrl: 7719621.07, currentBrl: 8107629.31 },
      { id: 'demo-005', label: 'Contrato 005', initialBrl: 4363356.89, currentBrl: 5719910.68 },
      { id: 'demo-006', label: 'Contrato 006', initialBrl: 3880631.57, currentBrl: 4298402.85 },
      { id: 'demo-007', label: 'Contrato 007', initialBrl: 2475288.24, currentBrl: 2614503.78 },
      { id: 'demo-008', label: 'Contrato 008', initialBrl: 1938250.01, currentBrl: 1938250.01 },
    ],
  },
}

export const demoInvestmentsSource: InvestmentsSource = {
  mode: 'demo',
  async load(signal) {
    signal.throwIfAborted()
    return fixture
  },
}
