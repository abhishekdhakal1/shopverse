import { Loader2 } from 'lucide-react'

/** A centered spinner used for async page/section loading states. */
export default function Loader({ label = 'Loading...', fullHeight = true }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 text-ink-muted ${
        fullHeight ? 'min-h-[40vh]' : 'py-12'
      }`}
    >
      <Loader2 className="animate-spin text-primary-400" size={32} />
      <p className="text-sm">{label}</p>
    </div>
  )
}
