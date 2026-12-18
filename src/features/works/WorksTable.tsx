import { useEffect, useRef } from 'react'
import { Icon } from '../../components/Icon'
import { moneyFormat } from '../overview/metricFormats'
import { WorkForce } from './WorkForce'
import type { SortField, Work, WorksQuery, WorksResult } from './worksSource'

const columns: { field: SortField; label: string; money?: boolean }[] = [
  { field: 'item', label: 'Item' },
  { field: 'contract', label: 'Contrato' },
  { field: 'biddingSei', label: 'SEI Licitação' },
  { field: 'municipality', label: 'Município' },
  { field: 'force', label: 'Força' },
  { field: 'status', label: 'Status da obra' },
  { field: 'currentBrl', label: 'Valor atual', money: true },
  { field: 'paidBrl', label: 'Valor pago', money: true },
  { field: 'balanceBrl', label: 'Saldo', money: true },
]

function Money({ value }: { value: `${number}` | null }) {
  return value == null ? <Missing /> : moneyFormat.format(value)
}

function Missing() {
  return <span className="works-missing" aria-label="Sem informação" title="Sem informação">—</span>
}

type Props = {
  query: WorksQuery
  data?: WorksResult
  status: 'ready' | 'loading' | 'error'
  selectedId?: string
  onPage: (page: number) => void
  onSort: (field: SortField) => void
  onSelect: (row: Work) => void
  onClear: () => void
  retry: () => void
}

export function WorksTable({ query, data, status, selectedId, onPage, onSort, onSelect, onClear, retry }: Props) {
  const scrolling = useRef<HTMLDivElement>(null)
  const { sort, page, pageSize } = query
  const count = data?.count ?? 0
  const pages = data?.lastPage ?? 1
  useEffect(() => {
    if (scrolling.current) scrolling.current.scrollTop = 0
  }, [query])

  return (
    <section className="works-panel works-registry" aria-labelledby="works-registry-heading">
      <header className="works-panel-header">
        <h2 id="works-registry-heading"><Icon name="works" size={18} /> Registros de obras</h2>
        <span className="works-registry-count" role="status">
          {status === 'loading' ? 'Carregando…' : status === 'error' ? 'Consulta indisponível' : `${count} ${count === 1 ? 'obra' : 'obras'}`}
        </span>
      </header>
      <div className="works-table-scroll" ref={scrolling} role="region" aria-label="Tabela de obras com rolagem" tabIndex={0}>
        <table className="works-table" aria-busy={status === 'loading'}>
          <thead>
            <tr>{columns.map(({ field, label, money }) => (
              <th key={field} scope="col" className={money ? 'works-money' : undefined}
                aria-sort={sort.field === field ? sort.direction === 'asc' ? 'ascending' : 'descending' : undefined}>
                <button type="button" onClick={() => onSort(field)}>
                  {label}<span aria-hidden="true">{sort.field === field ? sort.direction === 'asc' ? '↑' : '↓' : ''}</span>
                </button>
              </th>
            ))}</tr>
          </thead>
          <tbody>
            {data?.rows.map(row => {
              const selected = selectedId === row.id
              return (
                <tr key={row.id} data-selected={selected} onClick={() => onSelect(row)}>
                  <td><button type="button" className="works-item" aria-pressed={selected}
                    aria-label={`Selecionar obra ${row.item}`} onClick={event => { event.stopPropagation(); onSelect(row) }}>{row.item ?? '—'}</button></td>
                  <td>{row.contract ?? <Missing />}</td>
                  <td className="works-sei">{row.biddingSei ?? <Missing />}</td>
                  <td className="works-place">{row.municipality ?? <Missing />}</td>
                  <td><WorkForce id={row.force} /></td>
                  <td>{row.status ? <span className="works-status" data-status={row.status}>{row.status}</span> : <Missing />}</td>
                  <td className="works-money"><Money value={row.currentBrl} /></td>
                  <td className="works-money works-paid"><Money value={row.paidBrl} /></td>
                  <td className="works-money"><Money value={row.balanceBrl} /></td>
                </tr>
              )
            })}
          </tbody>
          {data?.totals && <tfoot><tr>
            <th scope="row" colSpan={6}>Total da consulta</th>
            <td className="works-money"><Money value={data.totals.currentBrl} /></td>
            <td className="works-money"><Money value={data.totals.paidBrl} /></td>
            <td className="works-money"><Money value={data.totals.balanceBrl} /></td>
          </tr></tfoot>}
        </table>
        {status === 'loading' && <p className="works-table-message">Carregando os registros de obras…</p>}
        {status === 'error' && <div className="works-table-message">
          <p role="alert">Não foi possível carregar os registros.</p>
          <button className="overview-retry" type="button" onClick={retry}><Icon name="refresh" size={16} /> Tentar novamente</button>
        </div>}
        {status === 'ready' && !count && <div className="works-table-message">
          <p>Nenhuma obra encontrada.</p>
          <button className="works-text-button" type="button" onClick={onClear}>Limpar consulta</button>
        </div>}
      </div>
      <footer className="works-pagination" aria-label="Paginação da tabela">
        <span>{count ? `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, count)} de ${count}` : '—'}</span>
        <div>
          <button className="works-control" type="button" aria-label="Página anterior" disabled={page <= 1 || status !== 'ready'}
            onClick={() => onPage(page - 1)}>‹</button>
          {data ? <span aria-label={`Página ${page} de ${pages}`}>{page} / {pages}</span> : <span>—</span>}
          <button className="works-control" type="button" aria-label="Próxima página" disabled={page >= pages || status !== 'ready'}
            onClick={() => onPage(page + 1)}>›</button>
        </div>
      </footer>
    </section>
  )
}
