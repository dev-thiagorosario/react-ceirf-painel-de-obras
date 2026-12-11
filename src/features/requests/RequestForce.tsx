import { forces } from '../investments/forceIdentity'
import { MissingValue } from './RequestStatus'

export function RequestForce({ id, full = false }: { id: string | null; full?: boolean }) {
  if (!id) return <MissingValue compact={!full} />
  const force = forces.find(entry => entry.id === id)
  return (
    <span className="request-force" title={full ? undefined : force?.name}>
      <span className="request-emblems" aria-hidden="true">
        {force?.emblems.map(emblem => <img key={emblem} src={emblem} alt="" width="20" height="24" />)}
      </span>
      <span>{id}{force && (full ? <span className="request-force-name"> · {force.name}</span>
        : <span className="visually-hidden"> · {force.name}</span>)}</span>
    </span>
  )
}
