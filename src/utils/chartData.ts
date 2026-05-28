import {
  startOfDay, startOfMonth, startOfYear,
  endOfDay, endOfMonth, endOfYear,
  eachHourOfInterval, eachDayOfInterval, eachMonthOfInterval,
  isWithinInterval, parseISO, format,
} from 'date-fns'
import type { Transaction, ChartDataPoint, ChartPeriod } from '@/types'

export function buildChartSeries(
  transactions: Transaction[],
  period: ChartPeriod,
  reference: Date = new Date()
): ChartDataPoint[] {
  if (period === 'day') {
    const start = startOfDay(reference)
    const end = endOfDay(reference)
    const hours = eachHourOfInterval({ start, end })
    return hours.map((hour) => {
      const next = new Date(hour.getTime() + 3600000)
      const slice = transactions.filter((t) => {
        const d = parseISO(t.date)
        return d >= hour && d < next
      })
      return toPoint(format(hour, 'HH:mm'), slice)
    })
  }

  if (period === 'month') {
    const start = startOfMonth(reference)
    const end = endOfMonth(reference)
    const days = eachDayOfInterval({ start, end })
    return days.map((day) => {
      const slice = transactions.filter((t) =>
        isWithinInterval(parseISO(t.date), { start: startOfDay(day), end: endOfDay(day) })
      )
      return toPoint(format(day, 'd'), slice)
    })
  }

  // year
  const start = startOfYear(reference)
  const end = endOfYear(reference)
  const months = eachMonthOfInterval({ start, end })
  return months.map((month) => {
    const slice = transactions.filter((t) =>
      isWithinInterval(parseISO(t.date), { start: startOfMonth(month), end: endOfMonth(month) })
    )
    return toPoint(format(month, 'MMM'), slice)
  })
}

function toPoint(label: string, slice: Transaction[]): ChartDataPoint {
  const income = slice.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const expense = slice.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  return { label, income, expense, net: income - expense }
}
