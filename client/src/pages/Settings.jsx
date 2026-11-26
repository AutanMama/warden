import PageHeader from '../components/ui/PageHeader'
import Sheet, { SheetHeader } from '../components/ui/Sheet'
import { useAuth } from '../context/useAuth'
import { ROLE_LABEL, ROLE_TITLE } from '../lib/format'

export default function Settings() {
  const { user } = useAuth()
  return (
    <div className="max-w-2xl">
      <PageHeader section="Settings" title="Your account" />
      <Sheet>
        <SheetHeader title="Officer’s card" />
        <div className="flex items-center gap-4 p-5">
          <span className="grid size-14 place-items-center rounded-full bg-green font-serif text-xl font-bold text-bond">{user?.name?.[0]}</span>
          <div>
            <p className="font-serif text-xl font-semibold">{user?.name}</p>
            <p className="text-sm text-muted">{user?.email}</p>
          </div>
        </div>
        <dl className="divide-y divide-line border-t border-line">
          <div className="grid grid-cols-[140px_1fr] gap-3 px-5 py-3 text-sm">
            <dt className="label text-muted">Role</dt>
            <dd>
              {ROLE_LABEL[user?.role]} · {ROLE_TITLE[user?.role]}
            </dd>
          </div>
          <div className="grid grid-cols-[140px_1fr] gap-3 px-5 py-3 text-sm">
            <dt className="label text-muted">Role changes</dt>
            <dd className="text-muted">{user?.role === 'ADMIN' ? 'Manage roles from the staff roll.' : 'Ask the registrar (an admin) to change your role.'}</dd>
          </div>
        </dl>
      </Sheet>
    </div>
  )
}
