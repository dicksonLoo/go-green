import { Card } from '@/components/ui/Card'
import { formatCurrency } from '@/utils/formatters'
import { cn } from '@/utils/cn'

interface BalanceCardProps {
  balance: number
  income: number
  expense: number
}

export function BalanceCard({ balance, income, expense }: BalanceCardProps) {
  return (
    <Card className="p-6">
      <p className="text-sm text-slate-500 mb-1">Total Balance</p>
      <p
        className={cn(
          'text-4xl font-bold tracking-tight',
          balance > 0 ? 'text-green-600' : balance < 0 ? 'text-red-500' : 'text-slate-700'
        )}
      >
        {formatCurrency(balance)}
      </p>
      <div className="flex gap-6 mt-4 pt-4 border-t border-slate-100">
        <div>
          <p className="text-xs text-slate-400 mb-0.5">Total Income</p>
          <p className="text-sm font-semibold text-green-600">{formatCurrency(income)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400 mb-0.5">Total Expenses</p>
          <p className="text-sm font-semibold text-red-500">{formatCurrency(expense)}</p>
        </div>
      </div>
    </Card>
  )
}
