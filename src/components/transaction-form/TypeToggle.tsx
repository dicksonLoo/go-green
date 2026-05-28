import { cn } from '@/utils/cn'
import type { TransactionType } from '@/types'

interface TypeToggleProps {
  value: TransactionType
  onChange: (v: TransactionType) => void
}

export function TypeToggle({ value, onChange }: TypeToggleProps) {
  return (
    <div className="flex rounded-xl bg-slate-100 p-1">
      {(['income', 'expense'] as TransactionType[]).map((type) => (
        <button
          key={type}
          type="button"
          onClick={() => onChange(type)}
          className={cn(
            'flex-1 py-2 rounded-lg text-sm font-medium capitalize transition',
            value === type
              ? type === 'income'
                ? 'bg-white text-green-600 shadow-sm'
                : 'bg-white text-red-500 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          )}
        >
          {type === 'income' ? '+ Income' : '− Expense'}
        </button>
      ))}
    </div>
  )
}
