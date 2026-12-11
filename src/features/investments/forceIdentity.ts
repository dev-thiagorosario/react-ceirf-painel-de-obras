import pc from '../../assets/logo-pcba-160.webp'
import pm from '../../assets/logo-pmba-160.webp'
import cbm from '../../assets/logo-cbmba-160.webp'
import dpt from '../../assets/logo-dptba-160.webp'
import ssp from '../../assets/logo-sspba-160.webp'
import type { ForceId } from './investmentsSource'

export const forces: readonly {
  id: ForceId
  name: string
  emblems: readonly string[]
  color: string
}[] = [
  { id: 'PC-PM', name: 'Conjugada', emblems: [pc, pm], color: '#eac994' },
  { id: 'PM', name: 'Polícia Militar', emblems: [pm], color: '#a4c5f4' },
  { id: 'PC', name: 'Polícia Civil', emblems: [pc], color: '#9fddd1' },
  { id: 'CBM', name: 'Corpo de Bombeiros Militar', emblems: [cbm], color: '#f0b4a6' },
  { id: 'DPT', name: 'Departamento de Polícia Técnica', emblems: [dpt], color: '#c5bde9' },
  { id: 'SSP', name: 'Secretaria da Segurança Pública', emblems: [ssp], color: '#a6d3e6' },
]
