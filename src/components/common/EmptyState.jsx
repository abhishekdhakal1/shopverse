import { PackageSearch } from 'lucide-react'

/** A friendly placeholder for empty lists (no results, empty cart, etc). */
export default function EmptyState({
  icon: Icon = PackageSearch,
  title = 'Nothing here yet',
  description,
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl2 border border-primary-100 bg-white px-6 py-16 text-center">
      <div className="rounded-full bg-primary-50 p-4">
        <Icon className="text-primary-400" size={32} />
      </div>
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      {description && <p className="max-w-sm text-sm text-ink-muted">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
