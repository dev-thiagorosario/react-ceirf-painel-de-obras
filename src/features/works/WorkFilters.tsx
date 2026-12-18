import { useRef } from 'react'
import { useInlineFilters } from '../useInlineFilters'
import { Icon } from '../../components/Icon'
import { WorkForce } from './WorkForce'
import { filterFields, type FilterField, type FilterOption, type Filters, type Work, type WorksResult } from './worksSource'

const fields = Object.keys(filterFields) as FilterField[]

type Props = {
  filters: Filters
  search: string
  options?: WorksResult['options']
  municipalities: FilterOption[]
  onFilter: (field: FilterField, value: string) => void
  onSearch: (value: string) => void
  onClear: () => void
}

export function WorkFilters({ filters, search, options, municipalities, onFilter, onSearch, onClear }: Props) {
  const inline = useInlineFilters()
  const dialog = useRef<HTMLDialogElement>(null)
  const active = fields.filter(field => filters[field])
  const municipalityOptions = municipalities.length ? municipalities : options?.municipalityId ?? []
  const entries = (field: FilterField) => field === 'municipalityId' ? municipalityOptions : options?.[field] ?? []

  const controls = (
    <div className="works-filter-fields">
      {fields.map(field => {
        const value = filters[field] ?? ''
        const choices = entries(field)
        return (
          <label key={field}>
            <span>{filterFields[field]}</span>
            <span className="works-select">
              <select value={value} onChange={event => onFilter(field, event.target.value)}>
                <option value="">Todos</option>
                {value && !choices.some(option => option.value === value) && <option value={value}>{value}</option>}
                {choices.map(option => <option key={option.value} value={option.value}>
                  {field === 'force' ? `${option.value} · ${option.label}` : option.label}
                </option>)}
              </select>
              <Icon name="chevron" size={16} />
            </span>
          </label>
        )
      })}
    </div>
  )

  return (
    <div className="work-filters" aria-label="Consulta de obras">
      <div className="work-search">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="10" cy="10" r="5.5" /><path d="m14 14 5 5" />
        </svg>
        <input aria-label="Buscar por item, contrato, SEI ou município" type="search"
          placeholder="Buscar obras" value={search} onChange={event => onSearch(event.target.value)} />
      </div>
      {inline ? controls : (
        <button type="button" className="works-control works-filter-trigger" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M3 6h18M3 12h18M3 18h18" /><path strokeWidth="3" d="M8 4v4m8 2v4m-6 2v4" />
          </svg>
          Filtros {active.length > 0 && <span className="works-filter-count">{active.length}</span>}
        </button>
      )}
      {(active.length > 0 || search) && (
        <div className="work-filter-active">
          {active.map(field => {
            const label = entries(field).find(option => option.value === filters[field])?.label ?? filters[field]
            return <button key={field} type="button" className="works-chip" aria-label={`Remover filtro ${filterFields[field]}: ${label}`}
              onClick={() => onFilter(field, '')}>
              {field === 'force' ? <WorkForce id={filters[field] as Work['force']} /> : label}<span aria-hidden="true">×</span>
            </button>
          })}
          <button type="button" className="works-text-button" onClick={onClear}>Limpar</button>
        </div>
      )}
      {!inline && <dialog className="works-filter-dialog" ref={dialog} aria-labelledby="works-filter-heading">
        <header>
          <h2 id="works-filter-heading">Filtros da consulta</h2>
          <button className="works-control" type="button" aria-label="Fechar filtros" onClick={() => dialog.current?.close()}>×</button>
        </header>
        {controls}
        <footer>
          <button type="button" className="works-text-button" onClick={onClear} disabled={!active.length && !search}>Limpar filtros</button>
          <button type="button" className="works-control" onClick={() => dialog.current?.close()}>Ver resultados</button>
        </footer>
      </dialog>}
    </div>
  )
}
