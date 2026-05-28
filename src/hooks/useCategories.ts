'use client'

import useSWR from 'swr'
import { categoriesApi } from '@/lib/api-client'
import type { Category } from '@/types'

export function useCategories() {
  const { data, error, isLoading, mutate } = useSWR<Category[]>('/api/categories', () =>
    categoriesApi.list()
  )

  return {
    categories: data ?? [],
    isLoading,
    error,
    mutate,
  }
}
