'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { BalanceCard } from '@/components/dashboard/BalanceCard'
import { CashflowChart } from '@/components/dashboard/CashflowChart'
import { TransactionForm } from '@/components/transaction-form/TransactionForm'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { useTransactions } from '@/hooks/useTransactions'
import type { ChartPeriod } from '@/types'

export default function DashboardPage() {
  const { transactions, mutate } = useTransactions()
  const [period, setPeriod] = useState<ChartPeriod>('month')
  const [adding, setAdding] = useState(false)

  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800">Dashboard</h1>
        <Button onClick={() => setAdding(true)}>
          <Plus size={16} className="mr-1" />
          Add
        </Button>
      </div>

      <BalanceCard
        balance={totalIncome - totalExpense}
        income={totalIncome}
        expense={totalExpense}
      />

      <CashflowChart
        transactions={transactions}
        period={period}
        onPeriodChange={setPeriod}
      />

      <Modal open={adding} onClose={() => setAdding(false)} title="New Transaction">
        <TransactionForm
          onSave={async () => { await mutate(); setAdding(false) }}
          onCancel={() => setAdding(false)}
        />
      </Modal>
    </div>
  )
}
