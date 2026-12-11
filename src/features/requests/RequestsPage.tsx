import { useEffect, useRef, useState } from 'react'
import logo from '../../assets/logo-sspba-160.webp'
import { Icon } from '../../components/Icon'
import { DashboardNav } from '../overview/DashboardNav'
import { SurveyBackdrop } from '../overview/SurveyBackdrop'
import { RequestDetails } from './RequestDetails'
import { RequestFilters } from './RequestFilters'
import { RequestsTable } from './RequestsTable'
import type { RequestsQuery, RequestsSource } from './requestsSource'
import { useRequests } from './useRequests'
import './requests.css'

const initialQuery: RequestsQuery = {
  search: '',
  filters: {},
  page: 1,
  pageSize: 24,
}

export function RequestsPage({ source }: { source: RequestsSource }) {
  const [query, setQuery] = useState(initialQuery)
  const [selectedId, setSelectedId] = useState<string>()
  const [fullscreen, setFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const detailHeading = useRef<HTMLHeadingElement>(null)
  const { data, status, options, retry } = useRequests(source, query)
  const selected = data?.rows.find(row => row.id === selectedId) ?? data?.rows[0]

  useEffect(() => {
    const update = () => setFullscreen(document.fullscreenElement === root.current)
    document.addEventListener('fullscreenchange', update)
    return () => document.removeEventListener('fullscreenchange', update)
  }, [])

  async function toggleFullscreen() {
    if (!root.current) return
    setFullscreenError(false)
    try {
      if (document.fullscreenElement === root.current) await document.exitFullscreen()
      else await root.current.requestFullscreen()
    } catch {
      setFullscreenError(true)
    }
  }

  function changeQuery(update: (previous: RequestsQuery) => RequestsQuery) {
    setSelectedId(undefined)
    setQuery(update)
  }

  function clear() {
    changeQuery(previous => ({ ...previous, filters: {}, search: '', page: 1 }))
  }

  return (
    <div className="overview requests" id="pleitos" ref={root}>
      <SurveyBackdrop />
      <div className="overview-layout requests-layout">
        <div className="overview-identity">
          <img src={logo} alt="Brasão oficial da SSP da Bahia" width="64" height="64" />
          <p><strong>Secretaria da Segurança Pública</strong><span>Estado da Bahia · CEIRF</span></p>
        </div>
        {document.fullscreenEnabled && (
          <button type="button" className="fullscreen-button" onClick={toggleFullscreen}
            aria-label={fullscreen ? 'Sair da tela cheia' : 'Apresentar em tela cheia'}>
            <Icon name={fullscreen ? 'contract' : 'expand'} size={18} />
            <span>{fullscreen ? 'Sair da tela cheia' : 'Tela cheia'}</span>
          </button>
        )}
        <div className="request-page-title">
          <h1>Pleitos</h1>
          <p>Consulta de demandas e informações técnicas</p>
        </div>
        <DashboardNav />
        <div className="request-workspace">
          <div className="request-toolbar">
            <RequestFilters filters={query.filters} search={query.search} options={options}
              onSearch={search => changeQuery(previous => ({ ...previous, search, page: 1 }))}
              onFilters={filters => changeQuery(previous => ({ ...previous, filters, page: 1 }))}
              onClear={clear} />
            {source.mode === 'demo' && <p className="overview-demo"><Icon name="info" size={16} /> Dados demonstrativos</p>}
          </div>
          {fullscreenError && <p className="overview-status" role="status">O navegador não conseguiu alterar a tela cheia.</p>}
          <div className="request-panels">
            <RequestsTable query={query} data={data} status={status} selectedId={selected?.id} retry={retry} onClear={clear}
              onSelect={(id, keyboard) => {
                setSelectedId(id)
                if (keyboard || window.matchMedia('(max-width: 68rem)').matches) detailHeading.current?.focus()
              }}
              onPage={page => changeQuery(previous => ({ ...previous, page }))}
              onSort={field => changeQuery(previous => ({
                ...previous,
                page: 1,
                sort: { field, direction: previous.sort?.field === field && previous.sort.direction === 'asc' ? 'desc' : 'asc' },
              }))} />
            <RequestDetails record={selected} heading={detailHeading}
              onBack={() => root.current?.querySelector<HTMLElement>('.request-row-select[aria-pressed="true"]')?.focus()} />
          </div>
        </div>
      </div>
    </div>
  )
}
