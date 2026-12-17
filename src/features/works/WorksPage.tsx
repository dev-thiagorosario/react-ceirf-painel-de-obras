import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import logo from '../../assets/logo-sspba-160.webp'
import { Icon } from '../../components/Icon'
import { DashboardNav } from '../overview/DashboardNav'
import { SurveyBackdrop } from '../overview/SurveyBackdrop'
import { TerritoryMap } from './TerritoryMap'
import { WorkFilters } from './WorkFilters'
import { WorksTable } from './WorksTable'
import { useMunicipalities } from './useMunicipalities'
import { useWorks } from './useWorks'
import type { FilterField, SortField, Work, WorksQuery, WorksSource } from './worksSource'
import './works.css'

const initialQuery: WorksQuery = { filters: {}, search: '', sort: { field: 'item', direction: 'asc' }, page: 1, pageSize: 24 }

export function WorksPage({ source }: { source: WorksSource }) {
  const [query, setQuery] = useState<WorksQuery>(() => {
    const status = window.history.state?.worksStatus
    return status === 'Em execução' || status === 'Inaugurada'
      ? { ...initialQuery, filters: { status } }
      : initialQuery
  })
  const [selectedWork, setSelectedWork] = useState<Work>()
  const [fullscreen, setFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const deferredQuery = useDeferredValue(query)
  const { data, previous, retry, status } = useWorks(source, deferredQuery)
  const geography = useMunicipalities()
  const municipalityOptions = useMemo(() => (geography.shapes ?? [])
    .map(({ id, name }) => ({ value: id, label: name }))
    .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR')), [geography.shapes])

  useEffect(() => {
    const update = () => setFullscreen(document.fullscreenElement === panel.current)
    document.addEventListener('fullscreenchange', update)
    return () => document.removeEventListener('fullscreenchange', update)
  }, [])

  async function toggleFullscreen() {
    if (!panel.current) return
    setFullscreenError(false)
    try {
      if (document.fullscreenElement === panel.current) await document.exitFullscreen()
      else await panel.current.requestFullscreen()
    } catch {
      setFullscreenError(true)
    }
  }

  function filter(field: FilterField, value: string) {
    setSelectedWork(undefined)
    setQuery(previous => {
      const filters = { ...previous.filters }
      if (value) filters[field] = value
      else delete filters[field]
      return { ...previous, filters, page: 1 }
    })
  }

  function clear() {
    setSelectedWork(undefined)
    setQuery(previous => ({ ...previous, filters: {}, search: '', page: 1 }))
  }

  function sort(field: SortField) {
    setSelectedWork(undefined)
    setQuery(previous => ({
      ...previous, page: 1,
      sort: { field, direction: previous.sort.field === field && previous.sort.direction === 'asc' ? 'desc' : 'asc' },
    }))
  }

  const updating = query !== deferredQuery
  const filteredMunicipality = query.filters.municipalityId

  return (
    <div className="overview works" id="obras" ref={panel}>
      <SurveyBackdrop />
      <div className="works-layout">
        <header className="works-header">
          <div className="overview-identity">
            <img src={logo} alt="Brasão oficial da SSP da Bahia" width="48" height="48" />
            <p><strong>Painel de Obras</strong><span>SSP Bahia · CEIRF</span></p>
          </div>
          <DashboardNav />
        </header>
        <div className="works-title">
          <div>
            <h1>Obras</h1>
            <p>Consulta operacional, financeira e territorial</p>
          </div>
          <div className="works-title-actions">
            {source.mode === 'demo' && <p className="overview-demo"><Icon name="info" size={16} /> Dados demonstrativos</p>}
            {document.fullscreenEnabled && (
              <button className="fullscreen-button" type="button" onClick={toggleFullscreen}
                aria-label={fullscreen ? 'Sair da tela cheia' : 'Apresentar em tela cheia'}>
                <Icon name={fullscreen ? 'contract' : 'expand'} size={17} />
                <span>{fullscreen ? 'Sair da tela cheia' : 'Tela cheia'}</span>
              </button>
            )}
          </div>
          {fullscreenError && <p className="overview-status" role="status">O navegador não conseguiu alterar a tela cheia.</p>}
        </div>
        <WorkFilters filters={query.filters} search={query.search} options={previous?.options} municipalities={municipalityOptions}
          onFilter={filter} onClear={clear} onSearch={search => {
            setSelectedWork(undefined)
            setQuery(previous => ({ ...previous, search, page: 1 }))
          }} />
        <div className="works-workspace">
          <TerritoryMap shapes={geography.shapes} failed={geography.failed} retry={geography.retry}
            summaries={data?.municipalities} municipalityId={filteredMunicipality}
            selectedWork={selectedWork} onSelect={id => filter('municipalityId', filteredMunicipality === id ? '' : id)} onRemove={() => {
              if (selectedWork) setSelectedWork(undefined)
              else filter('municipalityId', '')
            }} />
          <WorksTable query={query} data={updating ? undefined : data} status={updating ? 'loading' : status} retry={retry}
            selectedId={selectedWork?.id} onSort={sort} onClear={clear}
            onPage={page => {
              setSelectedWork(undefined)
              setQuery(previous => ({ ...previous, page }))
            }}
            onSelect={row => setSelectedWork(previous => previous?.id === row.id ? undefined : row)} />
        </div>
      </div>
    </div>
  )
}
