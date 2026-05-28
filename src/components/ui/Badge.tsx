interface BadgeProps {
  color: string
  icon?: string | null
  name: string
}

export function Badge({ color, icon, name }: BadgeProps) {
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
      style={{ backgroundColor: color + '20', color }}
    >
      {icon && <span>{icon}</span>}
      {name}
    </span>
  )
}
