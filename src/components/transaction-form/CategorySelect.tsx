'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useCategories } from '@/hooks/useCategories'
import { categoriesApi } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import type { TransactionType } from '@/types'

const SWATCHES = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

interface CategorySelectProps {
  value: string
  transactionType: TransactionType
  onChange: (id: string) => void
}

export function CategorySelect({ value, transactionType, onChange }: CategorySelectProps) {
  const { categories, mutate } = useCategories()
  const [adding, setAdding] = useState(false)
  const [newName, setNewName] = useState('')
  const [newColor, setNewColor] = useState(SWATCHES[0])
  const [newIcon, setNewIcon] = useState('')
  const [saving, setSaving] = useState(false)

  const filtered = categories.filter(
    (c) => c.type === transactionType || c.type === 'both'
  )

  async function handleAddCategory() {
    if (!newName.trim()) return
    setSaving(true)
    try {
      const created = await categoriesApi.create({
        name: newName.trim(),
        type: transactionType,
        color: newColor,
        icon: newIcon || undefined,
        isDefault: false,
      })
      await mutate()
      onChange(created.id)
      setAdding(false)
      setNewName('')
      setNewIcon('')
      setNewColor(SWATCHES[0])
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>

      {!adding ? (
        <div className="flex gap-2">
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition bg-white"
          >
            <option value="">Select category</option>
            {filtered.map((c) => (
              <option key={c.id} value={c.id}>
                {c.icon ? `${c.icon} ` : ''}{c.name}
              </option>
            ))}
          </select>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setAdding(true)}
            title="Add new category"
          >
            <Plus size={16} />
          </Button>
        </div>
      ) : (
        <div className="border border-slate-200 rounded-xl p-3 space-y-3">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">New category</p>
          <input
            autoFocus
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Category name"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition text-sm"
          />
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Color:</span>
            <div className="flex gap-1.5">
              {SWATCHES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setNewColor(c)}
                  className="w-5 h-5 rounded-full border-2 transition"
                  style={{
                    backgroundColor: c,
                    borderColor: newColor === c ? '#1e293b' : 'transparent',
                  }}
                />
              ))}
              <input
                type="color"
                value={newColor}
                onChange={(e) => setNewColor(e.target.value)}
                className="w-5 h-5 rounded cursor-pointer border-0"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Icon:</span>
            <input
              value={newIcon}
              onChange={(e) => setNewIcon(e.target.value)}
              placeholder="emoji (optional)"
              className="flex-1 px-2 py-1 rounded-lg border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={handleAddCategory} disabled={saving || !newName.trim()}>
              {saving ? 'Saving…' : 'Add'}
            </Button>
            <Button size="sm" variant="ghost" type="button" onClick={() => setAdding(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
