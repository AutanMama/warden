import { useId } from 'react'

// The registry seal: a ringed emblem with a shield, lettered around the edge.
export default function Seal({ className = 'size-10', tone = 'green', text = 'WARDEN · REGISTRY OF DECISIONS ·' }) {
  const id = useId().replace(/:/g, '')
  const ink = tone === 'light' ? 'fill-brass-light' : 'fill-green'
  const stroke = tone === 'light' ? 'stroke-brass-light' : 'stroke-green'
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <path id={`ring-${id}`} d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
      </defs>
      <circle cx="50" cy="50" r="47" fill="none" className={stroke} strokeWidth="2.5" />
      <circle cx="50" cy="50" r="27" fill="none" className={stroke} strokeWidth="1.5" />
      <text className={`${ink} font-sans text-[9.5px] font-semibold tracking-[0.18em]`}>
        <textPath href={`#ring-${id}`} startOffset="0">
          {text}
        </textPath>
      </text>
      <path d="M50 33l13 5v9c0 9-5.6 15.4-13 19-7.4-3.6-13-10-13-19v-9l13-5Z" className={ink} />
      <path d="M44 50l4.2 4.2L57 45.5" fill="none" className={tone === 'light' ? 'stroke-green' : 'stroke-bond'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
