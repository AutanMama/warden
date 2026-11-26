import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Inbox } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Sheet from '../components/ui/Sheet'
import { RegisterSkeleton } from '../components/ui/Skeleton'
import { StatusMark } from '../components/brand/Stamp'
import { useAuth } from '../context/useAuth'
import { formatDayShort, refNo } from '../lib/format'
import { listRequests } from '../api/requests'

// The checker's desk: each pending filing as a docket card.
export default function Approvals() {
  const { user } = useAuth()
  const [pending, setPending] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    listRequests()
      .then((rows) => setPending(rows.filter((r) => r.status === 'pending')))
      .catch(() => setError('Couldn’t load approvals.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <PageHeader section="§3 · The checker’s desk" title="Approvals" subtitle="Filings waiting on a checker’s decision. You can’t decide your own." />

      {loading ? (
        <Sheet>
          <RegisterSkeleton rows={3} />
        </Sheet>
      ) : error ? (
        <Sheet padded className="text-center text-rejected">
          {error}
        </Sheet>
      ) : pending.length === 0 ? (
        <Sheet padded className="flex flex-col items-center py-14 text-center">
          <Inbox className="size-8 text-muted" strokeWidth={1.5} aria-hidden />
          <p className="mt-3 font-serif text-xl">The desk is clear.</p>
          <p className="text-sm text-muted">Nothing is waiting on a decision.</p>
        </Sheet>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {pending.map((r) => {
            const mine = r.maker.email === user?.email
            return (
              <li key={r.id}>
                <Link to={`/requests/${r.id}`} className="group block h-full rounded-md border border-line bg-bond p-5 shadow-sheet transition hover:-translate-y-0.5 hover:border-green">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-mono text-xs text-muted">{refNo(r)}</p>
                    <StatusMark status="pending" />
                  </div>
                  <h2 className="mt-3 font-serif text-xl leading-snug font-semibold">{r.title}</h2>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{r.reason}</p>
                  <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-dashed border-line pt-3 text-sm">
                    <div>
                      <dt className="label text-muted">Amount</dt>
                      <dd className="font-mono">{r.amount}</dd>
                    </div>
                    <div>
                      <dt className="label text-muted">Maker</dt>
                      <dd className="truncate">{mine ? 'You' : r.maker.name}</dd>
                    </div>
                    <div>
                      <dt className="label text-muted">Filed</dt>
                      <dd className="font-mono">{formatDayShort(r.submittedAt)}</dd>
                    </div>
                  </dl>
                  <p className={`mt-4 flex items-center gap-1.5 text-sm font-semibold ${mine ? 'text-muted' : 'text-green'}`}>
                    {mine ? 'Your own filing. Another officer must decide it.' : 'Open and decide'}
                    {!mine && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />}
                  </p>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
