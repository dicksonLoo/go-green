'use client'

import useSWR from 'swr'
import { transactionsApi } from '@/lib/api-client'
import type { Transaction } from '@/types'

export function useTransactions(params?: Record<string, string>) {
  const qs = params ? '?' + new URLSearchParams(params).toString() : ''
  const key = `/api/transactions${qs}`

  const { data, error, isLoading, mutate } = useSWR<Transaction[]>(key, () =>
    transactionsApi.list(params)
  )

  return {
    transactions: data ?? [],
    isLoading,
    error,
    mutate,
  }
}
