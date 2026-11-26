import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Seal from '../components/brand/Seal'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import Notice from '../components/ui/Notice'
import { useAuth } from '../context/useAuth'
import { apiMessage } from '../lib/format'
import { createRequest } from '../api/requests'

const DEPARTMENTS = ['Engineering', 'Finance', 'Design', 'Marketing', 'Operations']

export default function NewRequest() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [form, setForm] = useState({ title: '', item: '', amount: '', department: DEPARTMENTS[0], reason: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const request = await createRequest(form)
      navigate(`/requests/${request.id}`)
    } catch (err) {
      setError(apiMessage(err, 'Couldn’t file this request.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/requests" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden /> Back to the register
      </Link>

      <form onSubmit={handleSubmit} className="rounded-md border border-line bg-bond shadow-sheet">
        <header className="flex items-center gap-4 border-b-2 border-ink px-6 py-6 sm:px-10">
          <Seal className="size-14 shrink-0" />
          <div>
            <p className="label text-brass">Form W-2</p>
            <h1 className="font-serif text-3xl font-semibold">Request for approval</h1>
            <p className="text-sm text-muted">Complete every line. A checking officer will decide it.</p>
          </div>
        </header>

        <div className="space-y-7 px-6 py-8 sm:px-10">
          {error && <Notice>{error}</Notice>}
          <Field number="1" label="Subject" required placeholder="e.g. Laptop procurement" value={form.title} onChange={update('title')} />
          <Field number="2" label="Item" required placeholder="What exactly are you requesting?" value={form.item} onChange={update('item')} />
          <div className="grid gap-7 sm:grid-cols-2">
            <Field number="3" label="Amount" optional placeholder="₦0" value={form.amount} onChange={update('amount')} />
            <Field number="4" label="Department" as="select" options={DEPARTMENTS} value={form.department} onChange={update('department')} />
          </div>
          <Field number="5" label="Reason" as="textarea" required placeholder="Why is this needed?" value={form.reason} onChange={update('reason')} />

          <div className="border-t border-dashed border-line pt-6">
            <p className="label text-muted">Filed by</p>
            <p className="mt-2 font-serif text-xl text-green italic">{user?.name}</p>
          </div>
        </div>

        <footer className="flex flex-col-reverse gap-2 border-t border-line bg-board/60 px-6 py-4 sm:flex-row sm:justify-end sm:px-10">
          <Button as={Link} to="/requests" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            File request
          </Button>
        </footer>
      </form>
    </div>
  )
}
