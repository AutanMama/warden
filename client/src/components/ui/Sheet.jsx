// A sheet of bond paper. Everything in Warden that is "a document" sits on one.
export default function Sheet({ as: Tag = 'section', className = '', padded = false, children, ...props }) {
  return (
    <Tag className={`rounded-md border border-line bg-bond shadow-sheet ${padded ? 'p-5 md:p-6' : ''} ${className}`} {...props}>
      {children}
    </Tag>
  )
}

export function SheetHeader({ title, note, action }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
      <div className="flex items-baseline gap-3">
        <h2 className="label text-ink">{title}</h2>
        {note && <span className="text-xs text-muted">{note}</span>}
      </div>
      {action}
    </div>
  )
}
