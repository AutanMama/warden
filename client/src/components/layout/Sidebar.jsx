import { NavLink } from 'react-router-dom'
import { Lock, X } from 'lucide-react'
import Logo from './Logo'
import { FOOTER_SECTIONS, SECTIONS } from './nav'
import { useAuth } from '../../context/useAuth'
import { can } from '../../lib/permissions'

function Entry({ to, label, icon: Icon, number, locked, onNavigate }) {
  if (locked) {
    return (
      <div className="flex cursor-not-allowed items-center gap-3 rounded-[4px] px-3 py-2 text-sm text-green-muted/50 select-none" title={`${label} is restricted for your role`}>
        {number && <span className="w-5 font-mono text-xs">§{number}</span>}
        <Icon className="size-4" aria-hidden />
        <span className="flex-1">{label}</span>
        <Lock className="size-3.5" aria-label="Restricted" />
      </div>
    )
  }
  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-[4px] px-3 py-2 text-sm transition-colors ${isActive ? 'bg-bond font-semibold text-green' : 'text-green-muted hover:bg-white/10 hover:text-bond'}`
      }
    >
      {number && <span className="w-5 font-mono text-xs opacity-70">§{number}</span>}
      <Icon className="size-4" aria-hidden />
      {label}
    </NavLink>
  )
}

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth()
  const locked = (permission) => Boolean(permission) && !can(user?.role, permission)

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-ink/40 md:hidden" onClick={onClose} aria-hidden />}
      <aside
        className={`fixed top-0 left-0 z-40 flex h-screen w-64 shrink-0 flex-col bg-green text-bond transition-transform duration-200 md:sticky md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
        aria-label="Register index"
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <Logo dark />
          <button type="button" onClick={onClose} className="grid size-8 place-items-center rounded text-green-muted hover:text-bond md:hidden" aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>

        <p className="label px-5 pt-5 pb-2 text-brass-light">Index</p>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-2">
          {SECTIONS.map((s, i) => (
            <Entry key={s.to} {...s} number={i + 1} locked={locked(s.permission)} onNavigate={onClose} />
          ))}
        </nav>

        <div className="space-y-0.5 border-t border-white/10 px-2 py-3">
          {FOOTER_SECTIONS.map((s) => (
            <Entry key={s.to} {...s} onNavigate={onClose} />
          ))}
        </div>
      </aside>
    </>
  )
}
