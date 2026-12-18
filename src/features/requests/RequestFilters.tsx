import { useRef, useState } from 'react'
import { useInlineFilters } from '../useInlineFilters'
import { Icon } from '../../components/Icon'
import { RequestForce } from './RequestForce'
import { filterFields, type FilterField, type RequestFilters as Filters, type RequestsResult } from './requestsSource'

const fields = Object.keys(filterFields) as FilterField[]

export function RequestFilters({ search, filters, options, onSearch, onFilters, onClear }: {
  search: string
  filters: Filters
  options?: RequestsResult['options']
  onSearch: (search: string) => void
  onFilters: (filters: Filters) => void
  onClear: () => void
}) {
  const inline = useInlineFilters()
  const dialog = useRef<HTMLDialogElement>(null)
  const [pending, setPending] = useState<Filters | null>(null)
  const draft = pending ?? filters
  const active = fields.filter(field => filters[field])

  const controls = (
    <div className="request-filter-fields">
      {fields.map(field => {
        const choices = options?.[field] ?? []
        const value = draft[field] ?? ''
        return <label key={field}>
          <span>{filterFields[field]}</span>
          <span className="request-select">
            <select value={value} onChange={event => setPending({ ...draft, [field]: event.target.value })}>
              <option value="">Todos</option>
              {value && !choices.some(option => option.value === value) && <option value={value}>{value}</option>}
              {choices.map(option => <option key={option.value} value={option.value}>
                {field === 'force' ? `${option.value} · ${option.label}` : option.label}
              </option>)}
            </select>
            <Icon name="chevron" size={16} />
          </span>
        </label>
      })}
    </div>
  )

  const form = (
    <form className={inline ? 'request-inline' : undefined} onSubmit={event => {
      event.preventDefault()
      onFilters(draft)
      setPending(null)
      dialog.current?.close()
    }}>
      {!inline && <header>
        <h2 id="request-filter-title">Filtros de pleitos</h2>
        <button className="request-control" type="button" aria-label="Fechar filtros" onClick={() => dialog.current?.close()}>×</button>
      </header>}
      {controls}
      <footer>
        <button className="request-text-button" type="button" onClick={() => setPending({})}>Limpar filtros</button>
        <button className="request-control request-apply" type="submit">Aplicar filtros</button>
      </footer>
    </form>
  )

  return (
    <div className="request-filters">
      <label className="request-search">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="10" cy="10" r="5.5" /><path d="m14 14 5 5" />
        </svg>
        <span className="visually-hidden">Buscar por município, SEI, tipologia ou força</span>
        <input type="search" placeholder="Município, SEI ou tipologia" value={search}
          onChange={event => onSearch(event.target.value)} />
      </label>
      {inline ? form : (
        <button className="request-control" type="button" aria-haspopup="dialog" onClick={() => {
          setPending(filters)
          dialog.current?.showModal()
        }}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M3 6h18M3 12h18M3 18h18" /><path strokeWidth="3" d="M8 4v4m8 2v4m-6 2v4" />
          </svg>
          Filtros {active.length > 0 && <span className="request-filter-count">{active.length}</span>}
        </button>
      )}
      {(active.length > 0 || search) && <button className="request-text-button" type="button" onClick={() => { setPending(null); onClear() }}>Limpar consulta</button>}
      {active.length > 0 && <ul className="request-chips" aria-label="Filtros ativos">
        {active.map(field => <li key={field}>
          <button className="request-chip" type="button" aria-label={`Remover filtro ${filterFields[field]}: ${filters[field]}`}
            onClick={() => {
              const next = { ...filters }
              delete next[field]
              setPending(null)
              onFilters(next)
            }}>
            {field === 'force' ? <RequestForce id={filters[field] ?? null} /> : filters[field]}
            <span aria-hidden="true">×</span>
          </button>
        </li>)}
      </ul>}
      {!inline && <dialog className="request-filter-dialog" ref={dialog} onClose={() => setPending(null)} aria-labelledby="request-filter-title">
        {form}
      </dialog>}
    </div>
  )
}
