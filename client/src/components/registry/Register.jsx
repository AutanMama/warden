import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { StatusMark } from '../brand/Stamp'
import { formatDayShort, refNo } from '../../lib/format'

// The request register: a ruled ledger of filings with serial numbers.
// Columns are chosen per page; phones get one stacked entry per request.
export default function Register({ rows, columns = ['subject', 'department', 'maker', 'filed', 'status'], emptyLabel = 'No filings yet.' }) {
  if (rows.length === 0) return <p className="px-5 py-12 text-center font-serif text-muted italic">{emptyLabel}</p>

  const has = (c) => columns.includes(c)

  return (
    <>
      <table className="hidden w-full text-sm md:table">
        <thead>
          <tr className="border-b border-ink/70 text-left">
            <th className="label w-14 px-5 py-2.5 text-muted">No.</th>
            <th className="label px-3 py-2.5 text-muted">Subject</th>
            {has('department') && <th className="label px-3 py-2.5 text-muted">Department</th>}
            {has('amount') && <th className="label px-3 py-2.5 text-right text-muted">Amount</th>}
            {has('maker') && <th className="label px-3 py-2.5 text-muted">Maker</th>}
            {has('filed') && <th className="label px-3 py-2.5 text-muted">Filed</th>}
            <th className="label px-3 py-2.5 text-muted">Status</th>
            <th className="w-8" aria-hidden />
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id} className="group relative border-b border-line last:border-0 hover:bg-board/60">
              <td className="px-5 py-3 font-mono text-muted">{String(i + 1).padStart(3, '0')}</td>
              <td className="px-3 py-3">
                <Link to={`/requests/${r.id}`} className="font-semibold text-ink after:absolute after:inset-0 hover:underline">
                  {r.title}
                </Link>
                <p className="font-mono text-xs text-muted">{refNo(r)}</p>
              </td>
              {has('department') && <td className="px-3 py-3 text-muted">{r.department}</td>}
              {has('amount') && <td className="px-3 py-3 text-right font-mono">{r.amount}</td>}
              {has('maker') && <td className="px-3 py-3">{r.maker.name}</td>}
              {has('filed') && <td className="px-3 py-3 font-mono text-muted">{formatDayShort(r.submittedAt)}</td>}
              <td className="px-3 py-3">
                <StatusMark status={r.status} />
              </td>
              <td className="pr-4 text-right">
                <ChevronRight className="ml-auto size-4 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ol className="divide-y divide-line md:hidden">
        {rows.map((r, i) => (
          <li key={r.id}>
            <Link to={`/requests/${r.id}`} className="flex gap-3 px-4 py-3.5 active:bg-board">
              <span className="pt-0.5 font-mono text-xs text-muted">{String(i + 1).padStart(3, '0')}</span>
              <span className="min-w-0 flex-1">
                <span className="flex items-start justify-between gap-3">
                  <span className="font-semibold">{r.title}</span>
                  <StatusMark status={r.status} />
                </span>
                <span className="mt-1 block font-mono text-xs text-muted">{refNo(r)}</span>
                <span className="mt-1 block text-xs text-muted">
                  {[has('maker') && r.maker.name, r.department, has('amount') && r.amount !== '—' && r.amount, formatDayShort(r.submittedAt)].filter(Boolean).join(' · ')}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  )
}
