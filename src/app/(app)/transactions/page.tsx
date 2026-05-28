'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { TransactionFilters } from '@/components/transactions/TransactionFilters'
import { TransactionList } from '@/components/transactions/TransactionList'
import { TransactionForm } from '@/components/transaction-form/TransactionForm'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useTransactions } from '@/hooks/useTransactions'
import { useCategories } from '@/hooks/useCategories'
import { useTransactionFilter } from '@/hooks/useTransactionFilter'
import { transactionsApi } from '@/lib/api-client'
import type { Transaction, TransactionType } from '@/types'

export default function TransactionsPage() {
  const { transactions, mutate } = useTransactions()
  const { categories } = useCategories()

  const [search, setSearch] = useState('')
  const [type, setType] = useState<TransactionType | 'all'>('all')
  const [categoryId, setCategoryId] = useState('all')
  const [editing, setEditing] = useState<Transaction | null>(null)
  const [adding, setAdding] = useState(false)

  const filtered = useTransactionFilter(transactions, { search, type, categoryId })

  async function handleDelete(id: string) {
    await transactionsApi.delete(id)
    await mutate()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">Transactions</h1>
        <Button onClick={() => setAdding(true)}>
          <Plus size={16} className="mr-1" />
          Add
        </Button>
      </div>

      <TransactionFilters
        search={search}
        type={type}
        categoryId={categoryId}
        categories={categories}
        onSearchChange={setSearch}
        onTypeChange={setType}
        onCategoryChange={setCategoryId}
      />

      <Card className="p-2">
        <TransactionList
          transactions={filtered}
          onEdit={setEditing}
          onDelete={handleDelete}
          onAdd={() => setAdding(true)}
        />
      </Card>

      <Modal open={adding} onClose={() => setAdding(false)} title="New Transaction">
        <TransactionForm
          onSave={async () => { await mutate(); setAdding(false) }}
          onCancel={() => setAdding(false)}
        />
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit Transaction">
        {editing && (
          <TransactionForm
            initial={editing}
            onSave={async () => { await mutate(); setEditing(null) }}
            onCancel={() => setEditing(null)}
          />
        )}
      </Modal>
    </div>
  )
}
