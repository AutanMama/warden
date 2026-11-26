import PageHeader from '../components/ui/PageHeader'
import Sheet from '../components/ui/Sheet'

const FAQS = [
  {
    q: 'What is Warden?',
    a: 'A demonstration of a role-based approvals platform. Staff file requests, an authorised manager or admin approves or rejects them, and every decision is recorded in the audit ledger.',
  },
  {
    q: 'Why can’t I approve my own request?',
    a: 'That’s the maker/checker rule: whoever files a request can never be the one who decides it, even if their role allows approvals. The server enforces it, not just the interface.',
  },
  {
    q: 'What’s the difference between the three roles?',
    a: 'Staff (filing officers) can file requests. Managers (checking officers) can also approve or reject and read the ledger. Admins (registrars) can additionally manage the staff roll and roles.',
  },
  {
    q: 'Where does the ledger come from?',
    a: 'Every filing, approval and rejection, plus every role or account change, writes an entry with who did it, when, and the before and after state.',
  },
]

export default function Help() {
  return (
    <div className="max-w-3xl">
      <PageHeader section="Help" title="Questions about the registry" />
      <Sheet>
        <ol className="divide-y divide-line">
          {FAQS.map((item, i) => (
            <li key={item.q} className="grid grid-cols-[40px_1fr] gap-2 px-5 py-5">
              <span className="font-serif text-xl text-brass">{i + 1}.</span>
              <div>
                <h2 className="font-serif text-lg font-semibold">{item.q}</h2>
                <p className="mt-1 leading-relaxed text-muted">{item.a}</p>
              </div>
            </li>
          ))}
        </ol>
      </Sheet>
    </div>
  )
}
