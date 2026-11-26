import { CircleAlert } from 'lucide-react'

const TONES = {
  error: 'border-rejected/40 bg-rejected-soft text-rejected',
  info: 'border-line bg-sunk text-muted',
}

export default function Notice({ tone = 'error', icon: Icon = CircleAlert, children, className = '' }) {
  return (
    <p className={`flex items-start gap-2 rounded-[4px] border px-3 py-2.5 text-sm ${TONES[tone]} ${className}`} role={tone === 'error' ? 'alert' : undefined}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  )
}
