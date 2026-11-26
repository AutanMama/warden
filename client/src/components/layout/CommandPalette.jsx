import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CornerDownLeft, Lock, LogOut } from 'lucide-react'
import { SECTIONS } from './nav'
import { useAuth } from '../../context/useAuth'
import { can } from '../../lib/permissions'

// Mounted only while open, so the query resets on every open without an effect.
function Palette({ onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const commands = useMemo(() => {
    const all = [
      ...SECTIONS.map((s, i) => ({ ...s, hint: `§${i + 1}`, locked: s.permission ? !can(user?.role, s.permission) : false })),
      { label: 'Sign out', icon: LogOut, action: logout, locked: false },
    ]
    const q = query.trim().toLowerCase()
    return q ? all.filter((c) => c.label.toLowerCase().includes(q)) : all
  }, [query, user, logout])

  const selectable = commands.filter((c) => !c.locked)

  function run(cmd) {
    if (!cmd || cmd.locked) return
    if (cmd.to) navigate(cmd.to)
    if (cmd.action) cmd.action()
    onClose()
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, selectable.length - 1))
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    }
    if (e.key === 'Enter') run(selectable[active])
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} aria-hidden />
      <div role="dialog" aria-modal="true" aria-label="Go to a section" className="animate-rise relative w-full max-w-lg overflow-hidden rounded-md border border-line bg-bond shadow-sheet">
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
          placeholder="Go to a section…"
          aria-label="Search sections"
          className="w-full border-b border-line bg-transparent px-4 py-3.5 font-serif text-lg placeholder:text-muted/70 focus:outline-none focus-visible:outline-none"
        />
        <ul className="max-h-72 overflow-y-auto py-1.5">
          {commands.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted">No matching section.</li>}
          {commands.map((cmd) => {
            const Icon = cmd.icon
            const index = selectable.indexOf(cmd)
            const isActive = !cmd.locked && index === active
            return (
              <li key={cmd.label}>
                <button
                  type="button"
                  onClick={() => run(cmd)}
                  onMouseEnter={() => !cmd.locked && setActive(index)}
                  disabled={cmd.locked}
                  className={`flex w-full items-center gap-3 px-4 py-2 text-left text-sm ${cmd.locked ? 'cursor-not-allowed text-muted/50' : isActive ? 'bg-board text-ink' : 'text-muted'}`}
                >
                  <span className="w-6 font-mono text-xs">{cmd.hint}</span>
                  <Icon className="size-4" aria-hidden />
                  <span className="flex-1">{cmd.label}</span>
                  {cmd.locked ? <Lock className="size-3.5" aria-label="Restricted" /> : isActive && <CornerDownLeft className="size-3.5" aria-hidden />}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default function CommandPalette({ open, onClose }) {
  return open ? <Palette onClose={onClose} /> : null
}
