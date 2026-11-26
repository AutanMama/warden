import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Register from '../components/registry/Register'
import Sheet, { SheetHeader } from '../components/ui/Sheet'
import Notice from '../components/ui/Notice'
import { RegisterSkeleton } from '../components/ui/Skeleton'
import { useAuth } from '../context/useAuth'
import { can } from '../lib/permissions'
import { firstName, greeting, ROLE_TITLE } from '../lib/format'
import { listRequests } from '../api/requests'

// Chart colours mirror the brand tokens in styles/index.css (Recharts needs literal values).
const GREEN = '#1c4635'
const LINE = '#d6dbd3'
const MUTED = '#585f59'
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

function byWeekday(rows) {
  const counts = Object.fromEntries(WEEKDAYS.map((d) => [d, 0]))
  rows.forEach((r) => {
    const day = new Date(r.submittedAt).toLocaleDateString('en-GB', { weekday: 'short' })
    if (day in counts) counts[day] += 1
  })
  return WEEKDAYS.map((day) => ({ day, count: counts[day] }))
}

function byDepartment(rows) {
  return Object.values(
    rows.reduce((acc, r) => {
      acc[r.department] = acc[r.department] || { department: r.department, count: 0 }
      acc[r.department].count += 1
      return acc
    }, {}),
  )
}

const TODAY = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

function Tally({ label, value, tone }) {
  return (
    <div className="px-5 py-4">
      <p className="label text-muted">{label}</p>
      <p className={`mt-1 font-mono text-4xl font-bold ${tone}`}>{value}</p>
    </div>
  )
}

export default function Overview() {
  const { user } = useAuth()
  const isApprover = can(user?.role, 'approve_request')
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    listRequests()
      .then(setRows)
      .catch(() => setError('Couldn’t load requests.'))
      .finally(() => setLoading(false))
  }, [])

  const count = (status) => rows.filter((r) => r.status === status).length
  const pending = count('pending')
  const dash = (n) => (loading ? '—' : String(n).padStart(2, '0'))

  return (
    <div>
      <div className="mb-6 flex flex-col gap-1 border-b-2 border-ink pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label text-brass">The docket · {TODAY}</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight md:text-4xl">
            {greeting()}, {firstName(user?.name)}.
          </h1>
        </div>
        <p className="text-sm text-muted">Signed in as {ROLE_TITLE[user?.role]?.toLowerCase()}</p>
      </div>

      {error && <Notice className="mb-5">{error}</Notice>}

      <div className="mb-6 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <Link
          to={isApprover ? '/approvals' : '/requests'}
          className="group relative flex items-center justify-between gap-6 overflow-hidden rounded-md bg-green px-6 py-6 text-bond shadow-sheet transition-colors hover:bg-green-hover"
        >
          <div>
            <p className="label text-brass-light">{isApprover ? 'Awaiting your decision' : 'Your filings awaiting a checker'}</p>
            <p className="mt-2 font-mono text-6xl font-bold">{dash(pending)}</p>
            <p className="mt-1 text-sm text-green-muted">{isApprover ? 'Requests on the desk for a checker' : 'A checking officer will decide these'}</p>
          </div>
          <span className="flex items-center gap-2 rounded-[4px] border border-white/25 px-4 py-2 text-sm font-semibold transition-colors group-hover:border-brass-light group-hover:text-brass-light">
            {isApprover ? 'Review' : 'View'} <ArrowRight className="size-4" aria-hidden />
          </span>
        </Link>

        <Sheet className="grid grid-cols-2 divide-x divide-line">
          <Tally label="Approved" value={dash(count('approved'))} tone="text-approved" />
          <Tally label="Rejected" value={dash(count('rejected'))} tone="text-rejected" />
        </Sheet>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <Sheet>
          <SheetHeader title="Filings this week" note="By weekday" />
          <div className="px-3 pt-4 pb-2">
            <ResponsiveContainer width="100%" height={170}>
              <AreaChart data={byWeekday(rows)} margin={{ left: -20, right: 8 }}>
                <defs>
                  <linearGradient id="filings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={GREEN} stopOpacity={0.22} />
                    <stop offset="100%" stopColor={GREEN} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={LINE} strokeDasharray="3 4" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: MUTED }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: MUTED }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ stroke: LINE }} />
                <Area type="monotone" dataKey="count" name="Filings" stroke={GREEN} strokeWidth={2} fill="url(#filings)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Sheet>
        <Sheet>
          <SheetHeader title="By department" note="Where filings come from" />
          <div className="px-3 pt-4 pb-2">
            <ResponsiveContainer width="100%" height={170}>
              <BarChart data={byDepartment(rows)} margin={{ left: -20, right: 8 }}>
                <CartesianGrid vertical={false} stroke={LINE} strokeDasharray="3 4" />
                <XAxis dataKey="department" tick={{ fontSize: 11, fill: MUTED }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: MUTED }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#eceee8' }} />
                <Bar dataKey="count" name="Filings" fill={GREEN} radius={[2, 2, 0, 0]} maxBarSize={34} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Sheet>
      </div>

      <Sheet>
        <SheetHeader
          title={isApprover ? 'Latest filings' : 'Your latest filings'}
          action={
            <Link to="/requests" className="text-sm font-semibold text-green hover:underline">
              Full register
            </Link>
          }
        />
        {loading ? <RegisterSkeleton rows={4} /> : <Register rows={rows.slice(0, 6)} columns={['subject', 'maker', 'filed', 'status']} emptyLabel={isApprover ? 'Nothing has been filed yet.' : 'You haven’t filed anything yet.'} />}
      </Sheet>
    </div>
  )
}
