import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../components/Icon'
import { countFormat, formatEstimate } from './requestFormats'
import { RequestForce } from './RequestForce'
import { MissingValue, RequestStatus } from './RequestStatus'
import type { RequestsQuery, RequestsResult, RequestSortField } from './requestsSource'

const columns: readonly { field: RequestSortField; label: string }[] = [
  { field: 'municipality', label: 'Município' },
  { field: 'force', label: 'Força' },
  { field: 'typology', label: 'Tipologia' },
  { field: 'inspection', label: 'Vistoria' },
  { field: 'estimatedBrl', label: 'Valor estimado' },
]

export function RequestsTable({ query, data, status, selectedId, onSelect, onSort, onPage, onClear, retry }: {
  query: RequestsQuery
  data?: RequestsResult
  status: 'loading' | 'ready' | 'error'
  selectedId?: string
  onSelect: (id: string, keyboard?: boolean) => void
  onSort: (field: RequestSortField) => void
  onPage: (page: number) => void
  onClear: () => void
  retry: () => void
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [tooltipDismissed, setTooltipDismissed] = useState(false)
  const { sort, page, pageSize } = query
  const count = data?.count ?? 0
  const pages = data?.lastPage ?? 1

  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0
  }, [query])

  return (
    <section className="request-registry" aria-labelledby="request-registry-title">
      <header className="request-panel-heading">
        <h2 id="request-registry-title">Registros de pleitos</h2>
        <span className="request-result-count" role="status">
          {status === 'loading' ? 'Carregando…' : status === 'error' ? 'Consulta indisponível'
            : `${countFormat.format(count)} ${count === 1 ? 'registro' : 'registros'}`}
        </span>
        <button className="request-help" type="button" aria-label="Ajuda da tabela" aria-describedby="request-table-help"
          data-dismissed={tooltipDismissed} onFocus={() => setTooltipDismissed(false)}
          onPointerEnter={() => setTooltipDismissed(false)}
          onKeyDown={event => { if (event.key === 'Escape') setTooltipDismissed(true) }}>
          <Icon name="info" size={18} />
          <span role="tooltip" id="request-table-help">Selecione um município na tabela para consultar o pleito completo. Use os cabeçalhos para ordenar.</span>
        </button>
      </header>
      <div className="request-table-scroll" ref={scroller} role="region" tabIndex={0} aria-label="Tabela de pleitos com rolagem">
        <table className="request-table" aria-busy={status === 'loading'}>
          <thead>
            <tr>{columns.map(({ field, label }) => <th key={field} scope="col"
              aria-sort={sort?.field === field ? sort.direction === 'asc' ? 'ascending' : 'descending' : undefined}>
              <button type="button" onClick={() => onSort(field)}>
                {label}<span aria-hidden="true">{sort?.field === field ? sort.direction === 'asc' ? '↑' : '↓' : '↕'}</span>
              </button>
            </th>)}</tr>
          </thead>
          <tbody key={status}>
            {data?.rows.map(row => (
              <tr key={row.id} data-selected={selectedId === row.id} onClick={() => onSelect(row.id)}>
                <th scope="row">
                  <button className="request-row-select" type="button" aria-pressed={selectedId === row.id}
                    aria-controls="request-details" aria-label={`Detalhes de ${row.municipality ?? 'município sem informação'}${row.typology ? `, ${row.typology}` : ''}${row.requestSei ? `, SEI ${row.requestSei}` : ''}`}
                    onClick={event => { event.stopPropagation(); onSelect(row.id, event.detail === 0) }}>
                    <span>{row.municipality || <MissingValue compact />}</span>
                    <span className="request-row-arrow" aria-hidden="true">{selectedId === row.id ? '✓' : '›'}</span>
                  </button>
                </th>
                <td><RequestForce id={row.force} /></td>
                <td className="request-typology">{row.typology || <MissingValue compact />}</td>
                <td><RequestStatus value={row.inspection} /></td>
                <td className="request-estimate">{formatEstimate(row.estimatedBrl) ?? <MissingValue compact />}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {status === 'loading' && <p className="request-table-message">Carregando os registros de pleitos…</p>}
        {status === 'error' && <div className="request-table-message">
          <p role="alert">Não foi possível carregar os pleitos.</p>
          <button className="request-control" type="button" onClick={retry}><Icon name="refresh" size={16} /> Tentar novamente</button>
        </div>}
        {status === 'ready' && !count && <div className="request-table-message">
          <p>Nenhum pleito encontrado.</p>
          {(query.search || Object.values(query.filters).some(Boolean)) &&
            <button className="request-text-button" type="button" onClick={onClear}>Limpar consulta</button>}
        </div>}
      </div>
      <footer className="request-pagination" aria-label="Paginação dos pleitos">
        <span>{count ? `${countFormat.format((page - 1) * pageSize + 1)}–${countFormat.format(Math.min(page * pageSize, count))} de ${countFormat.format(count)}` : '—'}</span>
        <div>
          <button className="request-control" type="button" aria-label="Página anterior" disabled={page <= 1 || status !== 'ready'}
            onClick={() => onPage(page - 1)}>‹</button>
          {data ? <span aria-label={`Página ${page} de ${pages}`}>{page} / {pages}</span> : <span>—</span>}
          <button className="request-control" type="button" aria-label="Próxima página" disabled={page >= pages || status !== 'ready'}
            onClick={() => onPage(page + 1)}>›</button>
        </div>
      </footer>
    </section>
  )
}
