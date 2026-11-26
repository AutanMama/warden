import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Logo from '../components/layout/Logo'
import Seal from '../components/brand/Seal'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import Notice from '../components/ui/Notice'
import { useAuth } from '../context/useAuth'

const DEMO_ACCOUNTS = [
  { role: 'Admin', title: 'Registrar', email: 'admin@warden.dev', detail: 'Full access: staff roll, permissions, audit ledger' },
  { role: 'Manager', title: 'Checking officer', email: 'manager@warden.dev', detail: 'Approves or rejects filings, reads the ledger' },
  { role: 'Staff', title: 'Filing officer', email: 'staff@warden.dev', detail: 'Files requests, nothing else' },
]
const DEMO_PASSWORD = 'password123'

const RULES = [
  { n: 'I', title: 'Permissions are enforced by the server.', body: 'Three roles with genuinely different access, checked on every request, not just hidden buttons.' },
  { n: 'II', title: 'Nobody checks their own filing.', body: 'The maker of a request can never be its checker. The API refuses it.' },
  { n: 'III', title: 'Everything goes in the ledger.', body: 'Every approval, rejection and role change is recorded with who, when and what changed.' },
]

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function doLogin(loginEmail, loginPassword) {
    setError('')
    setLoading(true)
    try {
      await login(loginEmail, loginPassword)
      navigate('/overview')
    } catch (err) {
      setError(err.response ? err.response.data?.message || 'Invalid email or password.' : 'Can’t reach the server right now. Please try again in a moment.')
    } finally {
      setLoading(false)
    }
  }

  function handleDemoLogin(demoEmail) {
    setEmail(demoEmail)
    setPassword(DEMO_PASSWORD)
    doLogin(demoEmail, DEMO_PASSWORD)
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-green p-12 text-bond lg:flex lg:flex-col lg:justify-between">
        <Seal className="pointer-events-none absolute -right-28 -bottom-28 size-[30rem] opacity-[0.07]" tone="light" />
        <Logo dark />
        <div className="relative">
          <p className="label text-brass-light">Live demonstration</p>
          <h1 className="mt-4 max-w-md font-serif text-5xl leading-[1.08] font-semibold">Every decision, on the record.</h1>
          <p className="mt-5 max-w-md text-green-muted">This is a working approvals platform. Every rule below is enforced by the API itself, so go ahead and try to break it.</p>
          <ol className="mt-10 space-y-5 border-t border-white/15 pt-8">
            {RULES.map((r) => (
              <li key={r.n} className="grid grid-cols-[40px_1fr] gap-3">
                <span className="font-serif text-2xl text-brass-light">{r.n}</span>
                <span>
                  <span className="block font-semibold">{r.title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-green-muted">{r.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <p className="relative font-mono text-xs text-green-muted">WARDEN · ESTD 2026 · ABUJA</p>
      </aside>

      <main className="flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <Logo />
          </div>

          <p className="label text-brass">Form W-1 · Sign in</p>
          <h2 className="mt-2 font-serif text-4xl font-semibold">Enter the registry</h2>
          <p className="mt-2 text-muted">Sign in with your account, or explore with one of the demo roles below.</p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              doLogin(email, password)
            }}
            className="mt-8 space-y-6"
          >
            {error && <Notice>{error}</Notice>}
            <Field number="1" label="Email" type="email" required autoComplete="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Field number="2" label="Password" type="password" required autoComplete="current-password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Button type="submit" size="lg" className="w-full" loading={loading}>
              Sign in
            </Button>
          </form>

          <div className="mt-10">
            <p className="label mb-3 text-muted">Or enter as a demo officer</p>
            <ul className="space-y-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <li key={acc.email}>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handleDemoLogin(acc.email)}
                    className="group flex w-full items-center gap-4 rounded-md border border-line bg-bond px-4 py-3 text-left transition hover:-translate-y-px hover:border-green hover:shadow-sheet disabled:opacity-60"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-green font-serif text-sm font-bold text-green">{acc.role[0]}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">
                        {acc.title} <span className="font-normal text-muted">· {acc.role}</span>
                      </span>
                      <span className="block truncate text-sm text-muted">{acc.detail}</span>
                    </span>
                    <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-green" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
