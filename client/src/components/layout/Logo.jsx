import Seal from '../brand/Seal'

export default function Logo({ dark = false, compact = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <Seal className="size-9 shrink-0" tone={dark ? 'light' : 'green'} />
      {!compact && (
        <span className="leading-none">
          <span className={`block font-serif text-xl font-bold tracking-tight ${dark ? 'text-bond' : 'text-ink'}`}>Warden</span>
          <span className={`label mt-1 block whitespace-nowrap ${dark ? 'text-brass-light' : 'text-brass'}`}>Decision registry</span>
        </span>
      )}
    </span>
  )
}
