'use client'

import { useState } from 'react'
import { TypeToggle } from './TypeToggle'
import { AmountInput } from './AmountInput'
import { CategorySelect } from './CategorySelect'
import { Button } from '@/components/ui/Button'
import { transactionsApi } from '@/lib/api-client'
import { toDatetimeLocalValue, fromDatetimeLocalValue } from '@/utils/formatters'
import type { Transaction, TransactionType } from '@/types'

interface TransactionFormProps {
  initial?: Transaction
  onSave: (t: Transaction) => void
  onCancel: () => void
}

export function TransactionForm({ initial, onSave, onCancel }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>(initial?.type ?? 'expense')
  const [amount, setAmount] = useState(initial ? String(initial.amount) : '')
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [date, setDate] = useState(
    initial ? toDatetimeLocalValue(initial.date) : toDatetimeLocalValue(new Date().toISOString())
  )
  const [amountError, setAmountError] = useState('')
  const [saving, setSaving] = useState(false)

  function handleTypeChange(t: TransactionType) {
    setType(t)
    setCategoryId('')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setAmountError('')

    const numAmount = parseFloat(amount)
    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      setAmountError('Enter a valid amount greater than 0')
      return
    }

    setSaving(true)
    try {
      const payload = {
        type,
        amount: numAmount,
        categoryId: categoryId || null,
        description,
        date: fromDatetimeLocalValue(date),
      }

      let saved: Transaction
      if (initial) {
        saved = await transactionsApi.update(initial.id, payload)
      } else {
        saved = await transactionsApi.create(payload as Parameters<typeof transactionsApi.create>[0])
      }
      onSave(saved)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <TypeToggle value={type} onChange={handleTypeChange} />

      <AmountInput value={amount} onChange={setAmount} error={amountError} />

      <CategorySelect value={categoryId} transactionType={type} onChange={setCategoryId} />

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          placeholder="What was this for?"
          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Date & Time</label>
        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
        />
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={saving} className="flex-1">
          {saving ? 'Saving…' : initial ? 'Update' : 'Add transaction'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
