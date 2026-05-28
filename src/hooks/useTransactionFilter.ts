'use client'

import { useMemo } from 'react'
import type { Transaction, TransactionType } from '@/types'

interface Filters {
  search: string
  type: TransactionType | 'all'
  categoryId: string
}

export function useTransactionFilter(transactions: Transaction[], filters: Filters) {
  return useMemo(() => {
    return transactions.filter((t) => {
      if (filters.type !== 'all' && t.type !== filters.type) return false
      if (filters.categoryId !== 'all' && t.categoryId !== filters.categoryId) return false
      if (filters.search) {
        const q = filters.search.toLowerCase()
        if (!t.description.toLowerCase().includes(q)) return false
      }
      return true
    })
  }, [transactions, filters])
}
