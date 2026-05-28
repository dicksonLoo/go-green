export type TransactionType = 'income' | 'expense'
export type ChartPeriod = 'day' | 'month' | 'year'

export interface Category {
  id: string
  userId: string
  name: string
  type: TransactionType | 'both'
  color: string
  icon?: string | null
  isDefault: boolean
  createdAt: string
}

export interface Transaction {
  id: string
  userId: string
  type: TransactionType
  amount: number
  categoryId: string | null
  category?: Category | null
  description: string
  date: string
  createdAt: string
  updatedAt: string
}

export interface AppUser {
  id: string
  username: string
}

export interface ChartDataPoint {
  label: string
  income: number
  expense: number
  net: number
}

export interface ApiError {
  error: string
}
