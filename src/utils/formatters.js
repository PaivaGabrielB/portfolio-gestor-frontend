import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'

dayjs.locale('pt-br')

export const formatDate = (date) => {
  if (!date) return '-'
  return dayjs(date).format('DD/MM/YYYY')
}

export const formatCurrency = (value) => {
  if (value == null) return '-'
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export const formatDuration = (days) => {
  if (!days) return '-'
  if (days < 30) return `${days} dias`
  const months = Math.round(days / 30)
  return `~${months} ${months === 1 ? 'mês' : 'meses'}`
}
