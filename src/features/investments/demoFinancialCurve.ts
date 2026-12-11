import type { FinancialCurve } from './investmentsSource'

// Cenário fictício independente dos valores de contratos e dos totais da página.
export const demoFinancialCurve: FinancialCurve = {
  periods: [
    { date: '2025-01-01', label: 'Jan/2025', plannedAccumulatedBrl: 1250000, actualAccumulatedBrl: 980000 },
    { date: '2025-02-01', label: 'Fev/2025', plannedAccumulatedBrl: 3800000, actualAccumulatedBrl: 2900000 },
    { date: '2025-03-01', label: 'Mar/2025', plannedAccumulatedBrl: 9100000, actualAccumulatedBrl: 7200000 },
    { date: '2025-04-01', label: 'Abr/2025', plannedAccumulatedBrl: 16200000, actualAccumulatedBrl: 13700000 },
    { date: '2025-05-01', label: 'Mai/2025', plannedAccumulatedBrl: 28400000, actualAccumulatedBrl: 21910000.52 },
    { date: '2025-06-01', label: 'Jun/2025', plannedAccumulatedBrl: 39800000, actualAccumulatedBrl: 32540000.15 },
    { date: '2025-07-01', label: 'Jul/2025', plannedAccumulatedBrl: 48700000, actualAccumulatedBrl: 41000000 },
    { date: '2025-08-01', label: 'Ago/2025', plannedAccumulatedBrl: 53800000, actualAccumulatedBrl: 45500000 },
    { date: '2025-09-01', label: 'Set/2025', plannedAccumulatedBrl: 56800000, actualAccumulatedBrl: 49300000 },
    { date: '2025-10-01', label: 'Out/2025', plannedAccumulatedBrl: 57900000, actualAccumulatedBrl: 52700000 },
    { date: '2025-11-01', label: 'Nov/2025', plannedAccumulatedBrl: 58800000, actualAccumulatedBrl: 54900000 },
    { date: '2025-12-01', label: 'Dez/2025', plannedAccumulatedBrl: 59500000, actualAccumulatedBrl: 56448920.30 },
  ],
}
