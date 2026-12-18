import { count, object, query } from '../api.ts'
import { total } from '../financial.ts'
import type { OverviewSource } from './overviewSource'

export const apiOverviewSource: OverviewSource = {
  async load(signal) {
    const indicator = (path: string, field: string) =>
      query('build-panel/' + path, signal, new URLSearchParams(), raw => count(object(raw)[field])).catch(() => null)
    const [requests, readyToOpen, opened, inProgress, paid] = await Promise.all([
      indicator('overview/claims', 'totalClaims'),
      indicator('total-builds-ready-for-inauguration', 'total'),
      indicator('total-inaugurated-builds', 'total_inaugurated_builds'),
      indicator('total-builds-in-progress', 'total_builds_in_progress'),
      total('paidBrl', signal).catch(() => null),
    ])
    return {
      indicators: { requests, readyToOpen, opened, inProgress, investedBrl: paid?.value ?? null },
      formatted: paid?.formatted, partial: paid?.partial,
    }
  },
}
