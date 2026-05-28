import type { Transaction, Category, AppUser } from '@/types'

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data as T
}

// Auth
export const authApi = {
  me: () => request<AppUser>('/api/auth/me'),
  login: (username: string, password: string) =>
    request<AppUser>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  register: (username: string, password: string) =>
    request<AppUser>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  logout: () => request<void>('/api/auth/logout', { method: 'POST' }),
}

// Transactions
export const transactionsApi = {
  list: (params?: Record<string, string>) => {
    const qs = params ? '?' + new URLSearchParams(params).toString() : ''
    return request<Transaction[]>(`/api/transactions${qs}`)
  },
  create: (data: Omit<Transaction, 'id' | 'userId' | 'createdAt' | 'updatedAt' | 'category'>) =>
    request<Transaction>('/api/transactions', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: Partial<Transaction>) =>
    request<Transaction>(`/api/transactions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) =>
    request<void>(`/api/transactions/${id}`, { method: 'DELETE' }),
}

// Categories
export const categoriesApi = {
  list: () => request<Category[]>('/api/categories'),
  create: (data: Omit<Category, 'id' | 'userId' | 'createdAt'>) =>
    request<Category>('/api/categories', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: Partial<Category>) =>
    request<Category>(`/api/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) =>
    request<void>(`/api/categories/${id}`, { method: 'DELETE' }),
}
