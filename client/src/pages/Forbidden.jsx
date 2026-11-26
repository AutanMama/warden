import { Link } from 'react-router-dom'
import Stamp from '../components/brand/Stamp'
import Button from '../components/ui/Button'
import { useAuth } from '../context/useAuth'
import { ROLE_TITLE } from '../lib/format'

export default function Forbidden() {
  const { user } = useAuth()
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <Stamp status="restricted" sub="Access denied" animate />
      <h1 className="mt-10 font-serif text-3xl font-semibold">This section is restricted</h1>
      <p className="mt-2 max-w-sm text-muted">Your role ({ROLE_TITLE[user?.role]?.toLowerCase()}) doesn’t include this permission. Ask the registrar if you think this is a mistake.</p>
      <Button as={Link} to="/overview" className="mt-8">
        Back to the docket
      </Button>
    </div>
  )
}
