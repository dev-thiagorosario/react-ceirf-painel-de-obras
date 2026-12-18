import { forces } from '../investments/forceIdentity'
import type { Work } from './worksSource'

export function WorkForce({ id }: { id: Work['force'] }) {
  const force = forces.find(entry => entry.id === id)
  if (!force && id) return <span>{id}</span>
  if (!force) return <span className="works-missing" aria-label="Sem informação">—</span>

  return (
    <span className="work-force" aria-label={force.name}>
      {force.emblems.map(emblem => <img key={emblem} src={emblem} alt="" width="20" height="23" />)}
      <span>{force.id}</span>
      <span className="work-force-tooltip" aria-hidden="true">{force.name}</span>
    </span>
  )
}
