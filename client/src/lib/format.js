// Registry reference for a request: WRD/<year filed>/<first six of the id>.
export function refNo(request) {
  const year = new Date(request.submittedAt).getFullYear()
  return `WRD/${year}/${request.id.slice(0, 6).toUpperCase()}`
}

export const shortId = (id) => id.slice(0, 8).toUpperCase()

const dayFmt = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
const dayShort = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short' })
const timeFmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })

export const formatDay = (iso) => dayFmt.format(new Date(iso))
export const formatDayShort = (iso) => dayShort.format(new Date(iso))
export const formatDateTime = (iso) => `${dayFmt.format(new Date(iso))}, ${timeFmt.format(new Date(iso))}`

export function greeting(hour = new Date().getHours()) {
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export const firstName = (name = '') => name.split(' ')[0]

export const ROLE_LABEL = { ADMIN: 'Admin', MANAGER: 'Manager', STAFF: 'Staff' }
export const ROLE_TITLE = { ADMIN: 'Registrar', MANAGER: 'Checking officer', STAFF: 'Filing officer' }

export const apiMessage = (err, fallback) => err?.response?.data?.message || fallback
