export function Bar({ className = '' }) {
  return <div className={`animate-pulse rounded-[3px] bg-sunk ${className}`} aria-hidden />
}

export function RegisterSkeleton({ rows = 5 }) {
  return (
    <div className="divide-y divide-line" aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-6 px-5 py-4">
          <Bar className="h-3.5 w-8" />
          <Bar className="h-3.5 w-1/3" />
          <Bar className="h-3.5 w-1/5" />
          <Bar className="ml-auto h-5 w-20" />
        </div>
      ))}
    </div>
  )
}

export function DocumentSkeleton() {
  return (
    <div className="mx-auto max-w-3xl" aria-busy="true" aria-label="Loading request">
      <Bar className="mb-6 h-4 w-32" />
      <div className="rounded-md border border-line bg-bond p-8">
        <div className="flex justify-between">
          <Bar className="size-16 rounded-full" />
          <Bar className="h-4 w-40" />
        </div>
        <Bar className="mt-8 h-8 w-2/3" />
        <div className="mt-8 space-y-4">
          {[0, 1, 2, 3].map((i) => (
            <Bar key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading page">
      <Bar className="mb-2 h-3 w-24" />
      <Bar className="mb-8 h-9 w-64" />
      <div className="rounded-md border border-line bg-bond">
        <RegisterSkeleton rows={4} />
      </div>
    </div>
  )
}
