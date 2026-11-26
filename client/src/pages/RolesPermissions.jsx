import { Check, Minus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Sheet from '../components/ui/Sheet'
import Notice from '../components/ui/Notice'
import { permissionMatrix } from '../data/permissionMatrix'

function Cell({ granted }) {
  return granted ? <Check className="mx-auto size-5 text-approved" strokeWidth={2.5} aria-label="Granted" /> : <Minus className="mx-auto size-4 text-line" aria-label="Not granted" />
}

export default function RolesPermissions() {
  return (
    <div>
      <PageHeader section="§6 · Schedule of permissions" title="Permissions" subtitle="What each role is authorised to do." />

      <Sheet className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="border-b-2 border-ink text-left">
              <th className="label px-5 py-3 text-muted">Power</th>
              {['Admin', 'Manager', 'Staff'].map((r) => (
                <th key={r} className="label px-4 py-3 text-center text-muted">
                  {r}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {permissionMatrix.map((row, i) => (
              <tr key={row.permission} className="border-b border-line last:border-0">
                <td className="px-5 py-3">
                  <span className="mr-3 font-mono text-xs text-brass">{String.fromCharCode(97 + i)})</span>
                  {row.permission}
                </td>
                <td className="px-4 py-3">
                  <Cell granted={row.admin} />
                </td>
                <td className="px-4 py-3">
                  <Cell granted={row.manager} />
                </td>
                <td className="px-4 py-3">
                  <Cell granted={row.staff} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Sheet>

      <Notice tone="info" className="mt-4">
        This schedule is enforced by API middleware, not just hidden in the interface. A Staff account gets a 403 from the server even if it calls the approve endpoint directly.
      </Notice>
    </div>
  )
}
