import { format, isValid } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function formatDate(date: string | Date | number | null | undefined): string {
  if (!date && date !== 0) {
    return '-'
  }

  let parsedDate: Date

  if (typeof date === 'number') {
    parsedDate = new Date(date)
  } else if (typeof date === 'string') {
    parsedDate = new Date(date)
  } else if (date instanceof Date) {
    parsedDate = date
  } else {
    return '-'
  }

  if (!isValid(parsedDate)) {
    return '-'
  }

  return format(parsedDate, "dd 'de' MMMM", { locale: ptBR })
}
