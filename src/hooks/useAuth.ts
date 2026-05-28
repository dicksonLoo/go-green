'use client'

import useSWR from 'swr'
import { useRouter } from 'next/navigation'
import { authApi } from '@/lib/api-client'
import type { AppUser } from '@/types'

const fetcher = () => authApi.me()

export function useAuth() {
  const router = useRouter()
  const { data: user, error, isLoading, mutate } = useSWR<AppUser>('/api/auth/me', fetcher)

  async function logout() {
    await authApi.logout()
    mutate(undefined, false)
    router.push('/login')
    router.refresh()
  }

  return { user, isLoading, isAuthenticated: !!user && !error, logout }
}
