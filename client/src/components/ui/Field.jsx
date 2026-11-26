import { useId } from 'react'

const CONTROL =
  'w-full border-0 border-b-2 border-line bg-transparent px-0 py-2 text-[15px] text-ink placeholder:text-muted/60 transition-colors focus:border-green focus:outline-none focus-visible:outline-none'

// A numbered line on an official form: "3. Amount ______".
export default function Field({ number, label, optional, as = 'input', options, className = '', ...props }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline gap-2">
        {number && <span className="font-mono text-sm text-brass">{number}.</span>}
        <span className="label text-ink">{label}</span>
        {optional && <span className="text-xs text-muted">optional</span>}
      </label>
      {as === 'select' ? (
        <select id={id} className={`${CONTROL} cursor-pointer`} {...props}>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : as === 'textarea' ? (
        <textarea id={id} rows={3} className={`${CONTROL} resize-none leading-relaxed`} {...props} />
      ) : (
        <input id={id} className={CONTROL} {...props} />
      )}
    </div>
  )
}
