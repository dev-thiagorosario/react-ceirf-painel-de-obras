import type { RequestRecord } from './requestsSource'

const municipalities = ['Alagoinhas', 'Barreiras', 'Camaçari', 'Feira de Santana', 'Ilhéus', 'Irecê', 'Jacobina', 'Jequié',
  'Juazeiro', 'Lençóis', 'Paulo Afonso', 'Porto Seguro', 'Salvador', 'Santo Antônio de Jesus', 'Senhor do Bonfim', 'Vitória da Conquista']

const examples = [
  { force: 'PC-PM', typology: 'Unidade conjugada' },
  { force: 'PC', typology: 'Delegacia territorial' },
  { force: 'PM', typology: 'Companhia independente' },
  { force: 'CBM', typology: 'Grupamento de bombeiros' },
  { force: 'DPT', typology: 'Unidade de perícia' },
  { force: 'SSP', typology: 'Centro integrado' },
] as const

const observations = [
  'Avaliar a implantação de unidade conjunta com acessos separados para atendimento ao público e circulação operacional. A análise preliminar considera a circulação de viaturas, a possibilidade de ampliação futura, a acessibilidade dos percursos internos e a disponibilidade de redes de água, energia e drenagem no entorno. A definição do programa depende da confirmação das áreas necessárias pelas duas forças.',
  'Prever área de atendimento reservada.',
  'Avaliar ampliação da área operacional.',
  'Confirmar espaço para manobra de veículos.',
  'Verificar condições de acesso ao lote.',
  null,
]

const terrain = ['Aprovado', 'Sem indicação de terreno', 'Com ressalvas', null]
const land = ['Aguardando a força', 'Não legalizado', 'Legalizado', null]
const inspection = ['Vistoriado', 'Não vistoriado', 'Vistoriado', null]
const environmental = ['ILA e Outorga', 'Não', null]

export const demoRequests: readonly RequestRecord[] = Array.from({ length: 1_024 }, (_, index) => {
  const group = Math.floor(index / municipalities.length)
  const number = String(index + 1).padStart(7, '0')
  return {
    id: `demo-${number}`,
    municipality: index % 101 === 100 ? null : municipalities[index % municipalities.length],
    ...examples[(index + group) % examples.length],
    observation: observations[(index + group) % observations.length],
    requestSei: index % 11 === 10 ? null : `000.0000.2099.${number}-00`,
    inspection: inspection[(index + group) % inspection.length],
    reportSei: index % 2 === 0 ? `000.0001.2099.${number}-00` : null,
    terrain: terrain[(index + Math.floor(index / 5)) % terrain.length],
    land: land[(index + Math.floor(index / 7) + 2) % land.length],
    environmental: environmental[(index + group) % environmental.length],
    estimatedBrl: index % 5 === 3 ? null : index === 24 ? 0 : 2_570_000.15 + index * 106_390,
  }
})
