const tones: Record<string, string> = {
  'Vistoriado': 'positive',
  'Não vistoriado': 'neutral',
  'Aprovado': 'positive',
  'Sem indicação de terreno': 'neutral',
  'Com ressalvas': 'attention',
  'Aguardando a força': 'attention',
  'Não legalizado': 'pending',
  'Legalizado': 'positive',
}

export function MissingValue({ compact = false }: { compact?: boolean }) {
  return <span className="request-missing">
    {compact ? <><span aria-hidden="true">—</span><span className="visually-hidden">Sem informação</span></> : 'Sem informação'}
  </span>
}

export function RequestStatus({ value, environmental = false }: { value: string | null; environmental?: boolean }) {
  if (!value) return <MissingValue />
  return <span className="request-status" data-tone={environmental && value.toUpperCase() === 'ILA E OUTORGA' ? 'reference' : tones[value[0].toUpperCase() + value.slice(1).toLowerCase()] ?? 'neutral'}>
    {value}
  </span>
}
