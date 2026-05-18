export const STATUS_LABELS = {
  EM_ANALISE: 'Em Análise',
  ANALISE_REALIZADA: 'Análise Realizada',
  ANALISE_APROVADA: 'Análise Aprovada',
  INICIADO: 'Iniciado',
  PLANEJADO: 'Planejado',
  EM_ANDAMENTO: 'Em Andamento',
  ENCERRADO: 'Encerrado',
  CANCELADO: 'Cancelado',
}

export const STATUS_COLORS = {
  EM_ANALISE: 'default',
  ANALISE_REALIZADA: 'processing',
  ANALISE_APROVADA: 'cyan',
  INICIADO: 'blue',
  PLANEJADO: 'geekblue',
  EM_ANDAMENTO: 'orange',
  ENCERRADO: 'green',
  CANCELADO: 'red',
}

// Ordered sequence used for sequential transitions
const STATUS_SEQUENCE = [
  'EM_ANALISE',
  'ANALISE_REALIZADA',
  'ANALISE_APROVADA',
  'INICIADO',
  'PLANEJADO',
  'EM_ANDAMENTO',
  'ENCERRADO',
]

export const TERMINAL_STATUSES = ['ENCERRADO', 'CANCELADO']

// Projects in these statuses cannot be deleted
export const NON_DELETABLE_STATUSES = ['INICIADO', 'EM_ANDAMENTO', 'ENCERRADO']

export const RISK_LABELS = {
  BAIXO: 'Baixo',
  MEDIO: 'Médio',
  ALTO: 'Alto',
}

export const RISK_COLORS = {
  BAIXO: 'green',
  MEDIO: 'orange',
  ALTO: 'red',
}

export function getNextStatus(currentStatus) {
  if (TERMINAL_STATUSES.includes(currentStatus)) return null
  const index = STATUS_SEQUENCE.indexOf(currentStatus)
  if (index === -1 || index === STATUS_SEQUENCE.length - 1) return null
  return STATUS_SEQUENCE[index + 1]
}
