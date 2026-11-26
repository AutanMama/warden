import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, LogOut, Menu, Search, Stamp } from 'lucide-react'
import CommandPalette from './CommandPalette'
import { useAuth } from '../../context/useAuth'
import { can } from '../../lib/permissions'
import { listRequests } from '../../api/requests'
import { ROLE_LABEL, ROLE_TITLE } from '../../lib/format'

function initials(name = '?') {
  return name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
}

export default function Topbar({ onMenuClick }) {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [pendingCount, setPendingCount] = useState(0)
  const menuRef = useRef(null)
  const isApprover = can(user?.role, 'approve_request')

  useEffect(() => {
    if (!isApprover) return
    listRequests()
      .then((rows) => setPendingCount(rows.filter((r) => r.status === 'pending').length))
      .catch(() => {})
  }, [isApprover])

  useEffect(() => {
    function onClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    function onKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-board/90 px-4 backdrop-blur sm:px-6">
      <button type="button" onClick={onMenuClick} className="grid size-9 place-items-center rounded text-muted hover:bg-sunk hover:text-ink md:hidden" aria-label="Open menu">
        <Menu className="size-5" />
      </button>

      <button
        type="button"
        onClick={() => setPaletteOpen(true)}
        className="flex h-10 w-full max-w-xs min-w-0 items-center gap-2 rounded-[4px] border border-line bg-bond px-3 text-sm text-muted transition-colors hover:border-ink/30"
      >
        <Search className="size-4 shrink-0" aria-hidden />
        <span className="flex-1 truncate text-left">Go to a section…</span>
        <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-xs sm:inline">⌘K</kbd>
      </button>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        {isApprover && (
          <Link
            to="/approvals"
            className="relative flex h-10 items-center gap-2 rounded-[4px] px-2.5 text-sm text-muted hover:bg-sunk hover:text-ink"
            aria-label={pendingCount ? `${pendingCount} requests awaiting a decision` : 'No requests awaiting a decision'}
          >
            <Stamp className="size-5" aria-hidden />
            {pendingCount > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-pending px-1 font-mono text-xs font-bold text-bond">{pendingCount}</span>}
          </Link>
        )}

        <div className="relative" ref={menuRef}>
          <button type="button" onClick={() => setMenuOpen((o) => !o)} className="flex items-center gap-2.5 rounded-[4px] py-1 pr-1 pl-1 hover:bg-sunk" aria-expanded={menuOpen}>
            <span className="grid size-9 place-items-center rounded-full bg-green font-serif text-sm font-bold text-bond">{initials(user?.name)}</span>
            <span className="hidden text-left leading-tight sm:block">
              <span className="block text-sm font-semibold">{user?.name}</span>
              <span className="block text-xs text-muted">{ROLE_TITLE[user?.role]}</span>
            </span>
            <ChevronDown className="size-4 text-muted" aria-hidden />
          </button>

          {menuOpen && (
            <div className="animate-rise absolute right-0 mt-2 w-56 overflow-hidden rounded-md border border-line bg-bond shadow-sheet">
              <div className="border-b border-line px-4 py-3">
                <p className="font-semibold">{user?.name}</p>
                <p className="text-xs text-muted">{user?.email}</p>
                <p className="label mt-2 text-brass">{ROLE_LABEL[user?.role]} access</p>
              </div>
              <button type="button" onClick={logout} className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-muted hover:bg-board hover:text-ink">
                <LogOut className="size-4" aria-hidden /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </header>
  )
}
