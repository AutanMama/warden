import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { RegisterSkeleton } from '../components/ui/Skeleton'
import { StatusMark } from '../components/brand/Stamp'
import { listAuditLog } from '../api/requests'

const ACTION_LABEL = {
  CREATED_REQUEST: 'Filed a request',
  APPROVED_REQUEST: 'Approved a request',
  REJECTED_REQUEST: 'Rejected a request',
  UPDATE_USER_ROLE: 'Changed a role',
  DISABLED_USER: 'Disabled an account',
  ENABLED_USER: 'Enabled an account',
}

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

  const total = events.length
  const days = events.reduce((acc, e, i) => {
    const last = acc[acc.length - 1]
    const entry = { ...e, serial: total - i }
    if (last && last.date === e.date) last.entries.push(entry)
    else acc.push({ date: e.date, entries: [entry] })
    return acc
  }, [])

  return (
    <div>
      <PageHeader section="§4 · Audit ledger" title="The ledger" subtitle="Every sensitive action, recorded with who did it and what changed. Entries can’t be edited." />

      <div className="overflow-hidden rounded-md border border-line bg-bond shadow-sheet">
        <div className="h-2 bg-green" aria-hidden />
        {loading ? (
          <RegisterSkeleton rows={6} />
        ) : error ? (
          <p className="px-5 py-12 text-center text-rejected">{error}</p>
        ) : total === 0 ? (
          <p className="px-5 py-12 text-center font-serif text-muted italic">The ledger is empty.</p>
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

      {selected && <EntryDrawer event={selected} serial={String(selected.serial).padStart(3, '0')} onClose={() => setSelected(null)} />}
    </div>
  )
}
