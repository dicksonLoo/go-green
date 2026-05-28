'use client'

import { useState, useEffect } from 'react'
import { format, parseISO } from 'date-fns'
import { TransactionItem } from './TransactionItem'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'
import type { Transaction } from '@/types'

const PAGE_SIZE = 25

interface TransactionListProps {
  transactions: Transaction[]
  onEdit: (t: Transaction) => void
  onDelete: (id: string) => void
  onAdd: () => void
}

export function TransactionList({ transactions, onEdit, onDelete, onAdd }: TransactionListProps) {
  const [page, setPage] = useState(1)

  useEffect(() => { setPage(1) }, [transactions.length])

  if (transactions.length === 0) {
    return <EmptyState icon="💸" title="No transactions yet" description="Start by adding your first transaction." actionLabel="Add transaction" onAction={onAdd} />
  }

  const visible = transactions.slice(0, page * PAGE_SIZE)

  // Group by date
  const groups: { date: string; items: Transaction[] }[] = []
  for (const t of visible) {
    const dateKey = format(parseISO(t.date), 'yyyy-MM-dd')
    const last = groups[groups.length - 1]
    if (last && last.date === dateKey) {
      last.items.push(t)
    } else {
      groups.push({ date: dateKey, items: [t] })
    }
  }

  return (
    <div className="space-y-1">
      {groups.map(({ date, items }) => (
        <div key={date}>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide px-4 py-2">
            {format(parseISO(date), 'EEEE, MMMM d, yyyy')}
          </p>
          {items.map((t) => (
            <TransactionItem
              key={t.id}
              transaction={t}
              onEdit={() => onEdit(t)}
              onDelete={() => onDelete(t.id)}
            />
          ))}
        </div>
      ))}

      {visible.length < transactions.length && (
        <div className="flex justify-center pt-4">
          <Button variant="secondary" onClick={() => setPage((p) => p + 1)}>
            Load more
          </Button>
        </div>
      )}
    </div>
  )
}
