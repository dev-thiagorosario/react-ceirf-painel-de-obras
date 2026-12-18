import { count, nullable } from '../api.ts'
import { listing, money } from '../listing.ts'
import type { RequestsSource } from './requestsSource'

export const apiRequestsSource: RequestsSource = {
  load: (input, signal) => listing('claims', input, signal, (records, options) => ({
    rows: records.map(row => ({
      id: String(count(row.sheet_row)), municipality: nullable(row.municipality),
      force: nullable(row.force), typology: nullable(row.typology), observation: nullable(row.typology_observation),
      requestSei: nullable(row.sei_process), inspection: nullable(row.inspection), reportSei: nullable(row.sei_report),
      terrain: nullable(row.land_status), land: nullable(row.land_regularization),
      environmental: nullable(row.environmental), estimatedBrl: money(row.estimated_amount),
    })),
    options: {
      municipality: options('municipalities'), force: options('forces'), typology: options('typologies'),
      inspection: options('inspections'), terrain: options('land_statuses'), land: options('land_regularizations'),
      environmental: options('environmental_options'),
    },
  })),
}
