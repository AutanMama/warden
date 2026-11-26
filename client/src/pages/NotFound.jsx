import { Link } from 'react-router-dom'
import Stamp, { StampFilter } from '../components/brand/Stamp'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-board px-6 text-center">
      <StampFilter />
      <Stamp status="missing" sub="Page not found" animate />
      <h1 className="mt-10 font-serif text-3xl font-semibold">There’s no such file</h1>
      <p className="mt-2 max-w-sm text-muted">The page you’re looking for doesn’t exist or may have moved.</p>
      <Button as={Link} to="/overview" className="mt-8">
        Back to the docket
      </Button>
    </div>
  )
}
