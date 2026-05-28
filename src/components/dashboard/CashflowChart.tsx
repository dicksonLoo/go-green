'use client'

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import { Card } from '@/components/ui/Card'
import { buildChartSeries } from '@/utils/chartData'
import { formatCurrency } from '@/utils/formatters'
import { cn } from '@/utils/cn'
import type { Transaction, ChartPeriod } from '@/types'

interface CashflowChartProps {
  transactions: Transaction[]
  period: ChartPeriod
  onPeriodChange: (p: ChartPeriod) => void
}

interface TooltipEntry { value?: number }
interface CustomTooltipProps {
  active?: boolean
  payload?: TooltipEntry[]
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-xs">
      <p className="font-medium text-slate-600 mb-2">{label}</p>
      <p className="text-green-600">Income: {formatCurrency(payload[0]?.value ?? 0)}</p>
      <p className="text-red-500">Expense: {formatCurrency(payload[1]?.value ?? 0)}</p>
      <p className="text-slate-700 font-semibold mt-1">
        Net: {formatCurrency((payload[0]?.value ?? 0) - (payload[1]?.value ?? 0))}
      </p>
    </div>
  )
}

const PERIODS: { value: ChartPeriod; label: string }[] = [
  { value: 'day', label: 'Day' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
]

export function CashflowChart({ transactions, period, onPeriodChange }: CashflowChartProps) {
  const data = buildChartSeries(transactions, period)

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold text-slate-800">Cashflow</h2>
        <div className="flex rounded-lg bg-slate-100 p-1 gap-1">
          {PERIODS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => onPeriodChange(value)}
              className={cn(
                'px-3 py-1 rounded-md text-xs font-medium transition',
                period === value ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ minWidth: 0 }}>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={60} tickFormatter={(v) => `$${v}`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} fill="url(#incomeGrad)" name="Income" />
            <Area type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} fill="url(#expenseGrad)" name="Expense" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
