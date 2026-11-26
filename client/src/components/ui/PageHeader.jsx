// Page title set like a section of an official register.
export default function PageHeader({ section, title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b-2 border-ink pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {section && <p className="label text-brass">{section}</p>}
        <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
