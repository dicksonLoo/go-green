'use client'

import { Search } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { Category, TransactionType } from '@/types'

interface TransactionFiltersProps {
  search: string
  type: TransactionType | 'all'
  categoryId: string
  categories: Category[]
  onSearchChange: (v: string) => void
  onTypeChange: (v: TransactionType | 'all') => void
  onCategoryChange: (v: string) => void
}

const TYPE_OPTIONS: { value: TransactionType | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
]

export function TransactionFilters({
  search, type, categoryId, categories,
  onSearchChange, onTypeChange, onCategoryChange,
}: TransactionFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <div className="relative flex-1 min-w-48">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search transactions…"
          className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white transition"
        />
      </div>

      <div className="flex rounded-lg bg-slate-100 p-1">
        {TYPE_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onTypeChange(value)}
            className={cn(
              'px-3 py-1.5 rounded-md text-xs font-medium transition',
              type === value ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <select
        value={categoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
      >
        <option value="all">All categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.icon ? `${c.icon} ` : ''}{c.name}
          </option>
        ))}
      </select>
    </div>
  )
}
