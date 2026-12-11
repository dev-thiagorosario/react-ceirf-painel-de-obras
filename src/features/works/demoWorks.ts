import { forces } from '../investments/forceIdentity'
import type { Work } from './worksSource'

// Localidades identificadas pelo IBGE. Vínculos e registros abaixo são demonstrativos.
const places = [
  ['2927408', 'Salvador', 'Metropolitano de Salvador'],
  ['2910800', 'Feira de Santana', 'Portal do Sertão'],
  ['2933307', 'Vitória da Conquista', 'Sudoeste Baiano'],
  ['2918407', 'Juazeiro', 'Sertão do São Francisco'],
  ['2903201', 'Barreiras', 'Bacia do Rio Grande'],
  ['2913606', 'Ilhéus', 'Litoral Sul'],
  ['2925303', 'Porto Seguro', 'Costa do Descobrimento'],
  ['2914604', 'Irecê', 'Irecê'],
  ['2917508', 'Jacobina', 'Piemonte da Diamantina'],
  ['2918001', 'Jequié', 'Médio Rio de Contas'],
  ['2931350', 'Teixeira de Freitas', 'Extremo Sul'],
  ['2902708', 'Barra', 'Velho Chico'],
  ['2919207', 'Lauro de Freitas', 'Metropolitano de Salvador'],
  ['2924009', 'Paulo Afonso', 'Itaparica'],
  ['2911105', 'Formosa do Rio Preto', 'Bacia do Rio Grande'],
  ['2919306', 'Lençóis', 'Chapada Diamantina'],
] as const

const amounts = [
  [48862000.70, 21019955.45, 27842045.25],
  [7510920.38, 7510920.38, 0],
  [3258340.20, 2257980.10, 1000360.10],
  [1940010, 0, 1940010],
  [null, null, null],
  [147089234.81, 84958470.10, 62130764.71],
  [1247610, 1247610, 0],
  [8916230.50, null, null],
] as const

export const demoWorks: Work[] = Array.from({ length: 72 }, (_, index) => {
  const item = index + 1
  const [municipalityId, municipality, territory] = places[(index * 5) % places.length]
  const [currentBrl, paidBrl, balanceBrl] = amounts[index % amounts.length]
  const status = [ 'Em execução', 'Inaugurada', 'Em execução', 'Em execução', null, 'Em execução', 'Inaugurada', null ][index % 8]
  return {
    id: `demo-${item}`,
    item,
    contract: index % 13 === 8 ? null : `${String(81 + Math.floor(index / 2)).padStart(3, '0')}/2026`,
    biddingSei: index % 11 === 5 ? null : `000.0000.2026.${String(800 + Math.floor(index / 2)).padStart(7, '0')}-00`,
    municipalityId: index === 71 ? null : municipalityId,
    municipality: index === 71 ? null : municipality,
    territory: index === 71 ? null : territory,
    force: index === 70 ? null : forces[index % forces.length].id,
    stage: ['Etapa A', 'Etapa B', 'Etapa C', null][Math.floor(index / 3) % 4],
    status,
    currentBrl,
    paidBrl,
    balanceBrl,
  }
})
