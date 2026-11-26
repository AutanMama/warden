import { CheckSquare, CircleHelp, History, Inbox, LayoutGrid, Settings, ShieldCheck, Users } from 'lucide-react'

// Each page is a numbered section of the register. `permission` gates it.
export const SECTIONS = [
  { to: '/overview', label: 'Overview', icon: LayoutGrid, permission: null },
  { to: '/requests', label: 'Requests', icon: Inbox, permission: 'view_requests' },
  { to: '/approvals', label: 'Approvals', icon: CheckSquare, permission: 'approve_request' },
  { to: '/audit-log', label: 'Audit ledger', icon: History, permission: 'view_audit_log' },
  { to: '/users', label: 'Staff roll', icon: Users, permission: 'manage_users' },
  { to: '/roles', label: 'Permissions', icon: ShieldCheck, permission: 'manage_roles' },
]

export const FOOTER_SECTIONS = [
  { to: '/settings', label: 'Settings', icon: Settings, permission: null },
  { to: '/help', label: 'Help', icon: CircleHelp, permission: null },
]
