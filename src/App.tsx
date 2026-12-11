import { lazy, Suspense, useEffect, useSyncExternalStore } from 'react'
import { AppShell } from './components/AppShell'
import { OverviewPage } from './features/overview/OverviewPage'
import { demoOverviewSource } from './features/overview/demoOverviewSource'

const Investments = lazy(async () => {
  const [{ InvestmentsPage }, { demoInvestmentsSource }] = await Promise.all([
    import('./features/investments/InvestmentsPage'),
    import('./features/investments/demoInvestmentsSource'),
  ])
  return { default: () => <InvestmentsPage source={demoInvestmentsSource} /> }
})

const Works = lazy(async () => {
  const [{ WorksPage }, { demoWorksSource }] = await Promise.all([
    import('./features/works/WorksPage'),
    import('./features/works/demoWorksSource'),
  ])
  return { default: () => <WorksPage source={demoWorksSource} /> }
})

const Requests = lazy(async () => {
  const [{ RequestsPage }, { demoRequestsSource }] = await Promise.all([
    import('./features/requests/RequestsPage'),
    import('./features/requests/demoRequestsSource'),
  ])
  return { default: () => <RequestsPage source={demoRequestsSource} /> }
})

function subscribe(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function currentPage(hash = window.location.hash) {
  if (hash === '#indicadores' || hash === '#obras' || hash === '#pleitos') return hash
  return '#visao-geral'
}

export default function App() {
  const page = useSyncExternalStore(subscribe, currentPage)

  useEffect(() => {
    function focusContent(event: HashChangeEvent) {
      const previous = new URL(event.oldURL).hash
      const next = new URL(event.newURL).hash
      if (currentPage(previous) !== currentPage(next)) {
        document.getElementById('conteudo')?.focus({ preventScroll: true })
        window.scrollTo(0, 0)
      }
    }

    window.addEventListener('hashchange', focusContent)
    return () => window.removeEventListener('hashchange', focusContent)
  }, [])

  return (
    <AppShell preserveHash={page !== '#visao-geral'}>
      <Suspense fallback={<p className="visually-hidden" role="status">Abrindo página do painel.</p>}>
        {page === '#indicadores' ? <Investments />
          : page === '#obras' ? <Works />
          : page === '#pleitos' ? <Requests />
          : <OverviewPage source={demoOverviewSource} />}
      </Suspense>
    </AppShell>
  )
}
