import type { Query } from './useInvestments'

export function QueryStatus({ query, empty }: { query: Query<unknown>; empty: string }) {
  return (
    <div className="investment-status" role="status">
      {query.status === 'loading' ? (
        <span className="investment-loading">Atualizando…</span>
      ) : query.status === 'error' ? (
        <>
          Falha na consulta.
          <button type="button" className="overview-retry" onClick={query.retry}>
            Tentar novamente
          </button>
        </>
      ) : (
        empty
      )}
    </div>
  )
}
