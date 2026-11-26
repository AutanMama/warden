import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FilePlus2 } from 'lucide-react'
import Register from '../components/registry/Register'
import PageHeader from '../components/ui/PageHeader'
import Sheet from '../components/ui/Sheet'
import Button from '../components/ui/Button'
import { RegisterSkeleton } from '../components/ui/Skeleton'
import { useAuth } from '../context/useAuth'
import { can } from '../lib/permissions'
import { listRequests } from '../api/requests'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'approved', label: 'Approved' },
  { id: 'rejected', label: 'Rejected' },
]

export default function Requests() {
  const { user } = useAuth()
  const isApprover = can(user?.role, 'approve_request')
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    listRequests()
      .then(setRows)
      .catch(() => setError('Couldn’t load requests.'))
      .finally(() => setLoading(false))
  }, [])

  const visible = filter === 'all' ? rows : rows.filter((r) => r.status === filter)

  return (
    <div>
      <PageHeader
        section="§2 · Register of requests"
        title={isApprover ? 'Requests' : 'Your requests'}
        subtitle={isApprover ? 'Every filing across the organisation, newest first.' : 'Everything you have filed, newest first.'}
        action={
          <Button as={Link} to="/requests/new">
            <FilePlus2 className="size-4" aria-hidden /> File a request
          </Button>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {FILTERS.map((f) => {
          const n = f.id === 'all' ? rows.length : rows.filter((r) => r.status === f.id).length
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`h-9 rounded-[4px] border px-3 text-sm font-medium transition-colors ${filter === f.id ? 'border-green bg-green text-bond' : 'border-line bg-bond text-muted hover:border-ink/30 hover:text-ink'}`}
            >
              {f.label} <span className="ml-1 font-mono text-xs opacity-75">{loading ? '' : n}</span>
            </button>
          )
        })}
      </div>

      <Sheet>
        {loading ? (
          <RegisterSkeleton />
        ) : error ? (
          <p className="px-5 py-12 text-center text-rejected">{error}</p>
        ) : (
          <Register rows={visible} columns={isApprover ? ['subject', 'department', 'maker', 'filed', 'status'] : ['subject', 'department', 'filed', 'status']} emptyLabel="No filings under this heading." />
        )}
      </Sheet>
    </div>
  )
}
