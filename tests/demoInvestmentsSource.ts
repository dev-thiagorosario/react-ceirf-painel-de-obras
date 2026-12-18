import type { ForceId, InvestmentsData, InvestmentsSource, Scope, WorkStatus } from '../src/features/investments/investmentsSource'

const stages = ['Etapa I', 'Etapa II', 'Etapa III', 'Etapa IV', 'Etapa V', 'Etapa VI', 'Etapa VII', 'Sem etapa']
const statuses: WorkStatus[] = ['INAUGURADA', 'EM EXECUÇÃO', 'CONCLUÍDA', 'ENTREGUE',
  'PENDÊNCIA', 'SUPRIMIDA', 'CT. RESCINDIDO', 'Sem informação']

// Apenas obras na última coluna. Pleitos e estimativas têm cobertura própria.
const samples: [ForceId, number, number, number[], number[]][] = [
  ['PC-PM', 48, 41682000, [415, 730, 381, 590, 215, 489, 273, 94], [22, 9, 3, 2, 1, 0, 1, 0]],
  ['PM', 165, 112439520, [1733, 1094, 1940, 956, 1250, 710, 905, 312], [92, 22, 8, 7, 4, 2, 1, 1]],
  ['PC', 112, 75602280, [915, 1480, 723, 1035, 664, 820, 418, 150], [45, 25, 7, 4, 3, 2, 1, 2]],
  ['CBM', 65, 41893670, [738, 545, 960, 417, 608, 311, 243, 96], [24, 12, 5, 3, 2, 1, 0, 1]],
  ['DPT', 34, 21259466, [261, 420, 176, 295, 134, 240, 129, 46], [10, 7, 2, 2, 1, 1, 0, 0]],
  ['SSP', 18, 9752605, [118, 77, 164, 121, 68, 103, 71, 28], [4, 4, 2, 1, 1, 0, 1, 0]],
]

// Montagem única das respostas fictícias em centavos. Cada contrato representa uma etapa.
const contracts = samples.flatMap(([force, , , amounts], row) =>
  amounts.map((amount, stage) => {
    const number = stage * samples.length + row + 1
    const current = amount * 1_000_000 + number * 317
    const added = Math.round(current * (8 + number * 7 % 15) / 100)
    const paid = Math.round(current * (97 - stage * 7 - number * 5 % 16) / 100)
    return { force, stage, number, current, added, paid }
  })).sort((a, b) => a.number - b.number)

function totals(rows: typeof contracts) {
  const sum = (key: 'current' | 'added' | 'paid') => rows.reduce((n, row) => n + row[key], 0)
  const current = sum('current')
  const paid = sum('paid')
  const added = sum('added')
  return {
    initialBrl: (current - added) / 100, amendedBrl: added / 100, currentBrl: current / 100,
    paidBrl: paid / 100, balanceBrl: (current - paid) / 100,
  }
}

function fixture(force: Scope): Omit<InvestmentsData, 'byForce'> {
  const rows = contracts.filter(row => !force || row.force === force)
  const counts = samples.filter(([id]) => !force || force === id).map(row => row[4])
  const total = counts.flat().reduce((a, b) => a + b, 0)
  return {
    totals: totals(rows),
    comparison: {
      dimension: 'contract',
      records: rows.map(({ number, current, added }) => ({
        id: 'demo-' + number, label: 'Contrato ' + String(number).padStart(3, '0'),
        initialBrl: (current - added) / 100, currentBrl: current / 100,
      })),
    },
    stages: stages.map((label, index) => ({ label, ...totals(rows.filter(row => row.stage === index)) })),
    works: {
      total,
      rows: statuses.map((label, index) => {
        const count = counts.reduce((n, group) => n + group[index], 0)
        return { label, count, share: count / total }
      }),
    },
  }
}

const snapshots = new Map<Scope, ReturnType<typeof fixture>>([[null, fixture(null)]])
const byForce: InvestmentsData['byForce'] = {}
for (const [id, requests, estimatedBrl] of samples) {
  const data = fixture(id)
  snapshots.set(id, data)
  byForce[id] = { requests, estimatedBrl, paidBrl: data.totals.paidBrl }
}

export const demoInvestmentsSource: InvestmentsSource = {
  mode: 'demo',
  distribution: async () => byForce,
  totals: async force => snapshots.get(force)?.totals,
  comparison: async force => snapshots.get(force)?.comparison,
  stages: async force => snapshots.get(force)?.stages,
  works: async force => snapshots.get(force)?.works,
}
