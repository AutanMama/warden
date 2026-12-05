import { useEffect, useMemo, useRef, useState } from 'react'
import { Download, Search, X } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { RegisterSkeleton } from '../components/ui/Skeleton'
import { StatusMark } from '../components/brand/Stamp'
import { listAuditLog } from '../api/requests'
import { downloadCsv } from '../lib/csv'
import Button from '../components/ui/Button'

const ACTION_LABEL = {
  CREATED_REQUEST: 'Filed a request',
  APPROVED_REQUEST: 'Approved a request',
  REJECTED_REQUEST: 'Rejected a request',
  UPDATE_USER_ROLE: 'Changed a role',
  DISABLED_USER: 'Disabled an account',
  ENABLED_USER: 'Enabled an account',
}

// Filter chips: each groups the actions an auditor usually asks about together.
const KINDS = [
  { id: 'all', label: 'All entries', actions: null },
  { id: 'filings', label: 'Filings', actions: ['CREATED_REQUEST'] },
  { id: 'decisions', label: 'Decisions', actions: ['APPROVED_REQUEST', 'REJECTED_REQUEST'] },
  { id: 'accounts', label: 'Accounts', actions: ['UPDATE_USER_ROLE', 'DISABLED_USER', 'ENABLED_USER'] },
]

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const displayResource = (r) => (UUID_RE.test(r) ? r.slice(0, 8).toUpperCase() : r)
const resultStatus = (result) => (result === 'success' ? 'approved' : 'rejected')

function EntryDrawer({ event, serial, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const rows = [
    ['Entry', `No. ${serial}`],
    ['Action', ACTION_LABEL[event.action] || event.action],
    ['Officer', event.user],
    ['Resource', displayResource(event.resource)],
    ['Recorded', `${event.date}, ${event.time}`],
    ['Before', event.before],
    ['After', event.after],
    ['Event ID', event.id],
  ]

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-ink/30" onClick={onClose} aria-hidden />
      <aside role="dialog" aria-modal="true" aria-label="Ledger entry" className="animate-rise relative h-full w-full max-w-md overflow-y-auto border-l border-line bg-bond p-6 shadow-sheet">
        <div className="mb-6 flex items-center justify-between border-b-2 border-ink pb-3">
          <h2 className="font-serif text-2xl font-semibold">Ledger entry</h2>
          <button ref={closeRef} type="button" onClick={onClose} className="grid size-9 place-items-center rounded text-muted hover:bg-sunk hover:text-ink" aria-label="Close entry">
            <X className="size-5" />
          </button>
        </div>
        <dl className="divide-y divide-dashed divide-line">
          {rows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[110px_1fr] gap-3 py-3">
              <dt className="label text-muted">{label}</dt>
              <dd className="font-mono text-sm break-all">{value ?? '—'}</dd>
            </div>
          ))}
          <div className="grid grid-cols-[110px_1fr] gap-3 py-3">
            <dt className="label text-muted">Result</dt>
            <dd>
              <StatusMark status={resultStatus(event.result)} label={event.result} />
            </dd>
          </div>
        </dl>
      </aside>
    </div>
  )
}

// The audit log, laid out as a bound ledger: numbered entries grouped under each day.
export default function AuditLog() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    listAuditLog()
      .then(setEvents)
      .catch(() => setError('Couldn’t load the audit ledger.'))
      .finally(() => setLoading(false))
  }, [])

  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('all')

  // Entry numbers come from the full ledger, so No.014 stays No.014 whatever is filtered.
  const numbered = useMemo(() => events.map((e, i) => ({ ...e, serial: events.length - i })), [events])
  const total = events.length

  const shown = useMemo(() => {
    const actions = KINDS.find((k) => k.id === kind).actions
    const q = query.trim().toLowerCase()
    return numbered.filter((e) => {
      if (actions && !actions.includes(e.action)) return false
      if (!q) return true
      return [e.user, ACTION_LABEL[e.action] || e.action, displayResource(e.resource), e.resource, e.before, e.after, e.date]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    })
  }, [numbered, kind, query])

  const days = shown.reduce((acc, e) => {
    const last = acc[acc.length - 1]
    if (last && last.date === e.date) last.entries.push(e)
    else acc.push({ date: e.date, entries: [e] })
    return acc
  }, [])

  const filtered = kind !== 'all' || query.trim() !== ''

  function exportCsv() {
    const today = new Date().toISOString().slice(0, 10)
    downloadCsv(
      `warden-audit-ledger-${today}.csv`,
      ['No.', 'Date', 'Time', 'Officer', 'Action', 'Resource', 'Before', 'After', 'Result', 'Event ID'],
      shown.map((e) => [String(e.serial).padStart(3, '0'), e.date, e.time, e.user, ACTION_LABEL[e.action] || e.action, e.resource, e.before, e.after, e.result, e.id]),
    )
  }

  return (
    <div>
      <PageHeader
        section="§4 · Audit ledger"
        title="The ledger"
        subtitle="Every sensitive action, recorded with who did it and what changed. Entries can’t be edited."
        action={
          <Button variant="secondary" onClick={exportCsv} disabled={loading || shown.length === 0}>
            <Download className="size-4" aria-hidden /> Export CSV
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by kind of entry">
          {KINDS.map((k) => (
            <button
              key={k.id}
              type="button"
              aria-pressed={kind === k.id}
              onClick={() => setKind(k.id)}
              className={`h-9 rounded-[4px] border px-3 text-sm font-medium transition-colors ${kind === k.id ? 'border-green bg-green text-bond' : 'border-line bg-bond text-muted hover:border-ink/30 hover:text-ink'}`}
            >
              {k.label}
            </button>
          ))}
        </div>
        <label className="relative block md:w-72">
          <span className="sr-only">Search the ledger</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Officer, action or reference"
            className="h-9 w-full rounded-[4px] border border-line bg-bond pr-3 pl-9 text-sm text-ink placeholder:text-muted/70 focus:border-green focus:outline-none"
          />
        </label>
      </div>

      <div className="overflow-hidden rounded-md border border-line bg-bond shadow-sheet">
        <div className="h-2 bg-green" aria-hidden />
        {loading ? (
          <RegisterSkeleton rows={6} />
        ) : error ? (
          <p className="px-5 py-12 text-center text-rejected">{error}</p>
        ) : total === 0 ? (
          <p className="px-5 py-12 text-center font-serif text-muted italic">The ledger is empty.</p>
        ) : shown.length === 0 ? (
          <p className="px-5 py-12 text-center font-serif text-muted italic">No entries match. Try another word or show all entries.</p>
        ) : (
          days.map((day) => (
            <section key={day.date}>
              <h2 className="label border-y border-line bg-board px-5 py-2 text-brass first:border-t-0">{day.date}</h2>
              <ol>
                {day.entries.map((e) => (
                  <li key={e.id}>
                    <button
                      type="button"
                      onClick={() => setSelected(e)}
                      className="grid w-full scroll-mt-28 grid-cols-[52px_1fr_auto] items-center gap-3 border-b border-line px-5 py-3 text-left last:border-0 hover:bg-board/60 sm:grid-cols-[60px_64px_1fr_auto]"
                    >
                      <span className="font-mono text-xs text-muted">No.{String(e.serial).padStart(3, '0')}</span>
                      <span className="hidden font-mono text-sm text-muted sm:block">{e.time}</span>
                      <span className="min-w-0 text-sm">
                        <span className="font-semibold">{e.user}</span> <span className="text-muted">{(ACTION_LABEL[e.action] || e.action).toLowerCase()}</span>
                        <span className="ml-2 font-mono text-xs text-muted">{displayResource(e.resource)}</span>
                        {e.before && e.after && (
                          <span className="mt-0.5 block font-mono text-xs text-muted">
                            {e.before} → <span className="text-ink">{e.after}</span>
                          </span>
                        )}
                      </span>
                      <StatusMark status={resultStatus(e.result)} label={e.result} />
                    </button>
                  </li>
                ))}
              </ol>
            </section>
          ))
        )}
      </div>

      {!loading && !error && filtered && shown.length > 0 && (
        <p className="mt-3 text-sm text-muted">
          Showing {shown.length} of {total} entries. Export includes only these.
        </p>
      )}

      {selected && <EntryDrawer event={selected} serial={String(selected.serial).padStart(3, '0')} onClose={() => setSelected(null)} />}
    </div>
  )
}
