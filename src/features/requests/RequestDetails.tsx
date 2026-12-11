import { useEffect, useRef, type RefObject } from 'react'
import { Icon } from '../../components/Icon'
import { RequestForce } from './RequestForce'
import { formatEstimate } from './requestFormats'
import { MissingValue, RequestStatus } from './RequestStatus'
import type { RequestRecord } from './requestsSource'

export function RequestDetails({ record, heading, onBack }: {
  record?: RequestRecord
  heading: RefObject<HTMLHeadingElement | null>
  onBack: () => void
}) {
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0
  }, [record])
  return (
    <aside className="request-details" id="request-details" aria-labelledby="request-detail-title">
      <header className="request-panel-heading">
        <Icon name="requests" size={18} />
        <h2 id="request-detail-title" ref={heading} tabIndex={-1}>Detalhes do pleito</h2>
        {record && <button className="request-text-button request-back" type="button" onClick={onBack}>Ir à linha</button>}
      </header>
      <div ref={scroller} className="request-details-scroll" tabIndex={0} role="region" aria-label="Informações do registro selecionado">
        {record ? <div className="request-detail-content" key={record.id}>
          <div className="request-detail-identity">
            <RequestForce id={record.force} full />
            <h3>{record.municipality || <MissingValue />}</h3>
            <p>{record.typology || <MissingValue />}</p>
          </div>
          <dl className="request-detail-list">
            <div className="request-detail-group">
              <div><dt>Vistoria</dt><dd><RequestStatus value={record.inspection} /></dd></div>
              <div><dt>Status do terreno</dt><dd><RequestStatus value={record.terrain} /></dd></div>
              <div><dt>Regularização fundiária</dt><dd><RequestStatus value={record.land} /></dd></div>
              <div><dt>Ambiental</dt><dd><RequestStatus value={record.environmental} environmental /></dd></div>
            </div>
            <div className="request-detail-processes">
              <div><dt>SEI Solicitação</dt><dd className="request-sei">{record.requestSei || <MissingValue />}</dd></div>
              <div><dt>Relatório SEI</dt><dd className="request-sei">{record.reportSei || <MissingValue />}</dd></div>
            </div>
            <div>
              <dt>Observação da tipologia</dt>
              <dd className="request-observation">{record.observation || <MissingValue />}</dd>
            </div>
            <div><dt>Valor estimado</dt><dd className="request-estimate">{formatEstimate(record.estimatedBrl) ?? <MissingValue />}</dd></div>
          </dl>
        </div> : <p className="request-detail-empty">Os detalhes aparecem ao selecionar um registro.</p>}
      </div>
    </aside>
  )
}
