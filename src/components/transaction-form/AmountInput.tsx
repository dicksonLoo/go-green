interface AmountInputProps {
  value: string
  onChange: (v: string) => void
  error?: string
}

export function AmountInput({ value, onChange, error }: AmountInputProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">Amount</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
        <input
          type="number"
          step="0.01"
          min="0.01"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0.00"
          className="w-full pl-7 pr-3 py-2 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}
