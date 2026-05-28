'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, List, LogOut } from 'lucide-react'
import { cn } from '@/utils/cn'
import { useAuth } from '@/hooks/useAuth'

const NAV = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/transactions', icon: List, label: 'Transactions' },
]

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-100 w-60">
      <div className="px-5 py-5 border-b border-slate-100">
        <span className="text-lg font-bold text-green-600">🌿 Go Green</span>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {NAV.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            onClick={onClose}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition',
              pathname.startsWith(href)
                ? 'bg-green-50 text-green-700'
                : 'text-slate-600 hover:bg-slate-50'
            )}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-100">
        <div className="px-3 py-2 mb-1">
          <p className="text-xs text-slate-400">Signed in as</p>
          <p className="text-sm font-medium text-slate-700 truncate">{user?.username}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition"
        >
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </div>
  )
}
