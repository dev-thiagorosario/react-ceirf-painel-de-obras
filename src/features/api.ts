type Row = Record<string, unknown>

export function object(value: unknown): Row {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('Objeto inválido')
  return Object.fromEntries(Object.entries(value))
}

export function list(value: unknown): unknown[] {
  if (!Array.isArray(value)) throw Error('Lista inválida')
  return value
}

export function text(value: unknown) {
  if (typeof value !== 'string' || !value.trim()) throw Error('Texto inválido')
  return value
}

export const nullable = (value: unknown) => value === null ? null : text(value)

export function count(value: unknown) {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) throw Error('Contagem inválida')
  return value
}

function isDecimal(value: string): value is `${number}` {
  return /^-?\d+\.\d{2}$/.test(value) && Number.isFinite(Number(value))
}

export function decimal(value: unknown) {
  const raw = text(value)
  if (!isDecimal(raw)) throw Error('Valor inválido')
  return raw
}

export const amount = (value: unknown) => value === null ? null : Number(decimal(value))

const base = (import.meta.env?.VITE_API_URL || '/api').replace(/\/+$/, '').replace(/\/api$/, '') + '/api/web/'
const cache = new Map<string, { expires: number; data: unknown }>()
let blockedUntil = 0

export async function get(path: string, signal: AbortSignal, params = new URLSearchParams()): Promise<unknown> {
  await Promise.resolve()
  signal.throwIfAborted()
  const url = base + path + (params.size ? '?' + params : '')
  const hit = cache.get(url)
  if (hit && hit.expires > Date.now()) return hit.data
  if (blockedUntil > Date.now()) throw Error('Aguarde para consultar novamente.')
  const response = await fetch(url, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(30000)]),
    headers: { Accept: 'application/json' },
  })
  if (response.status === 429) {
    const retry = response.headers.get('Retry-After') || '60'
    const until = /^\d+$/.test(retry) ? Date.now() + Number(retry) * 1000 : Date.parse(retry)
    blockedUntil = Math.max(blockedUntil, until || Date.now() + 60000)
    throw Error('Limite de consultas atingido.')
  }
  if (!response.ok) throw Error(response.status === 422 ? 'Filtros inválidos.' : 'Serviço indisponível.')
  const body = object(await response.json())
  if (body.status !== 'success' || body.data == null) throw Error('Resposta inválida')
  signal.throwIfAborted()
  // Cache only after the caller validates the endpoint-specific payload.
  return body.data
}

export async function query<T>(path: string, signal: AbortSignal, params: URLSearchParams, parse: (data: unknown) => T) {
  const raw = await get(path, signal, params)
  const result = parse(raw)
  const url = base + path + (params.size ? '?' + params : '')
  for (const [key, entry] of cache) if (entry.expires <= Date.now()) cache.delete(key)
  if (!cache.has(url)) cache.set(url, { expires: Date.now() + 30000, data: raw })
  return result
}
