// Rubber-stamp marks. The rough ink edge comes from an SVG filter defined once in StampFilter.

const INKS = {
  approved: { text: 'text-approved', border: 'border-approved', label: 'Approved' },
  rejected: { text: 'text-rejected', border: 'border-rejected', label: 'Rejected' },
  pending: { text: 'text-pending', border: 'border-pending', label: 'Pending review' },
  restricted: { text: 'text-rejected', border: 'border-rejected', label: 'Restricted' },
  missing: { text: 'text-muted', border: 'border-muted', label: 'No record' },
}

export function StampFilter() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <filter id="stamp-ink">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="rough" />
        <feComponentTransfer in="noise" result="speckle">
          <feFuncA type="discrete" tableValues="1 1 1 0 1 1 1 1" />
        </feComponentTransfer>
        <feComposite in="rough" in2="speckle" operator="in" />
      </filter>
    </svg>
  )
}

// The big stamp pressed onto a document.
export default function Stamp({ status, sub, animate = false, tilt = -8, className = '' }) {
  const ink = INKS[status] ?? INKS.pending
  return (
    <div
      className={`pointer-events-none inline-flex flex-col items-center rounded-md border-[3px] px-4 py-1.5 opacity-90 mix-blend-multiply ${ink.text} ${ink.border} ${animate ? 'animate-thump' : ''} ${className}`}
      style={{ '--tilt': `${tilt}deg`, transform: `rotate(${tilt}deg)`, filter: 'url(#stamp-ink)' }}
      role="img"
      aria-label={`Stamped ${ink.label}`}
    >
      <span className={`rounded-sm border-y-2 px-2 font-serif text-2xl font-bold tracking-[0.18em] uppercase ${ink.border}`}>{ink.label}</span>
      {sub && <span className="mt-0.5 font-mono text-xs tracking-wider uppercase">{sub}</span>}
    </div>
  )
}

// A small inline stamp used in registers and lists.
export function StatusMark({ status, label }) {
  const ink = INKS[status] ?? INKS.pending
  return (
    <span
      className={`inline-flex -rotate-2 items-center rounded-[3px] border-2 px-1.5 py-px font-sans text-xs font-bold tracking-[0.12em] whitespace-nowrap uppercase ${ink.text} ${ink.border}`}
    >
      {label || (status === 'pending' ? 'Pending' : ink.label)}
    </span>
  )
}
