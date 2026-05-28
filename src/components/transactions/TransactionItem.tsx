'use client'

import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { formatCurrency, formatDateTime } from '@/utils/formatters'
import { cn } from '@/utils/cn'
import type { Transaction } from '@/types'

interface TransactionItemProps {
  transaction: Transaction
  onEdit: () => void
  onDelete: () => void
}

export function TransactionItem({ transaction, onEdit, onDelete }: TransactionItemProps) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const cat = transaction.category

  return (
    <div className="flex items-center gap-3 py-3 px-4 hover:bg-slate-50 rounded-xl transition group">
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
        style={{ backgroundColor: (cat?.color ?? '#6b7280') + '20' }}
      >
        {cat?.icon ?? '📦'}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 truncate">{transaction.description}</p>
        <div className="flex items-center gap-2 mt-0.5">
          {cat && <Badge color={cat.color} name={cat.name} />}
          <span className="text-xs text-slate-400">{formatDateTime(transaction.date)}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <p
          className={cn(
            'text-sm font-semibold tabular-nums',
            transaction.type === 'income' ? 'text-green-600' : 'text-red-500'
          )}
        >
          {transaction.type === 'income' ? '+' : '−'}
          {formatCurrency(transaction.amount)}
        </p>

        <div className="hidden group-hover:flex items-center gap-1">
          {confirmDelete ? (
            <>
              <span className="text-xs text-slate-500 mr-1">Delete?</span>
              <Button size="sm" variant="danger" onClick={onDelete}>Yes</Button>
              <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(false)}>No</Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="ghost" onClick={onEdit}><Pencil size={14} /></Button>
              <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(true)}><Trash2 size={14} /></Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
