import { useEffect, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import Sheet from '../components/ui/Sheet'
import { RegisterSkeleton } from '../components/ui/Skeleton'
import { StatusMark } from '../components/brand/Stamp'
import { useAuth } from '../context/useAuth'
import { can } from '../lib/permissions'
import { apiMessage, ROLE_LABEL, ROLE_TITLE } from '../lib/format'
import { listUsers, updateUserRole, updateUserStatus } from '../api/requests'

const ROLES = ['ADMIN', 'MANAGER', 'STAFF']

function RoleControl({ user, editable, saving, onChange }) {
  if (!editable) return <span className="text-sm">{ROLE_LABEL[user.role]}</span>
  return (
    <select
      value={user.role}
      disabled={saving}
      onChange={(e) => onChange(e.target.value)}
      aria-label={`Role for ${user.name}`}
      className="h-9 cursor-pointer rounded-[4px] border border-line bg-bond px-2 text-sm hover:border-ink/30 focus:border-green focus:outline-none disabled:opacity-60"
    >
      {ROLES.map((r) => (
        <option key={r} value={r}>
          {ROLE_LABEL[r]}
        </option>
      ))}
    </select>
  )
}

export default function Users() {
  const { user: me } = useAuth()
  const canManageRoles = can(me?.role, 'manage_roles')
  const canManageUsers = can(me?.role, 'manage_users')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [savingId, setSavingId] = useState(null)
  const [rowError, setRowError] = useState({ id: null, message: '' })

  useEffect(() => {
    listUsers()
      .then(setUsers)
      .catch(() => setError('Couldn’t load the staff roll.'))
      .finally(() => setLoading(false))
  }, [])

  async function save(userId, change, fallback) {
    setSavingId(userId)
    setRowError({ id: null, message: '' })
    try {
      const updated = await change()
      setUsers((rows) => rows.map((r) => (r.id === userId ? updated : r)))
    } catch (err) {
      setRowError({ id: userId, message: apiMessage(err, fallback) })
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div>
      <PageHeader section="§5 · Staff roll" title="Staff roll" subtitle="Everyone with access to the registry. Changes to roles and accounts go into the ledger." />

      <Sheet>
        {loading ? (
          <RegisterSkeleton rows={3} />
        ) : error ? (
          <p className="px-5 py-12 text-center text-rejected">{error}</p>
        ) : (
          <ul className="divide-y divide-line">
            {users.map((u, i) => {
              const isSelf = u.id === me?.id
              const saving = savingId === u.id
              return (
                <li key={u.email} className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
                  <span className="hidden font-mono text-xs text-muted sm:block">{String(i + 1).padStart(3, '0')}</span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-green font-serif font-bold text-green">{u.name[0]}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      {u.name} {isSelf && <span className="font-normal text-muted">(you)</span>}
                    </p>
                    <p className="truncate text-sm text-muted">
                      {ROLE_TITLE[u.role]} · {u.email}
                    </p>
                    {rowError.id === u.id && <p className="mt-1 text-sm text-rejected">{rowError.message}</p>}
                  </div>
                  <RoleControl
                    user={u}
                    editable={canManageRoles && !isSelf}
                    saving={saving}
                    onChange={(role) => save(u.id, () => updateUserRole(u.id, role), 'Couldn’t update role.')}
                  />
                  <StatusMark status={u.isActive ? 'approved' : 'rejected'} label={u.isActive ? 'Active' : 'Disabled'} />
                  {canManageUsers && !isSelf && (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => save(u.id, () => updateUserStatus(u.id, !u.isActive), 'Couldn’t update status.')}
                      className="text-sm font-semibold text-muted underline-offset-4 hover:text-ink hover:underline disabled:opacity-60"
                    >
                      {u.isActive ? 'Disable' : 'Enable'}
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </Sheet>
    </div>
  )
}
