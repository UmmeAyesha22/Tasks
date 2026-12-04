// Skeleton cards shown while the API request is in progress.
const NoticeSkeleton = () => (
  <div className="animate-pulse rounded-2xl border-t-4 border-t-slate-200 bg-white p-6 shadow-sm">
    <div className="flex justify-between">
      <div className="h-5 w-24 rounded-full bg-slate-200" />
      <div className="h-4 w-20 rounded bg-slate-200" />
    </div>
    <div className="mt-5 h-6 w-4/5 rounded bg-slate-200" />
    <div className="mt-4 h-4 w-full rounded bg-slate-200" />
    <div className="mt-2 h-4 w-11/12 rounded bg-slate-200" />
    <div className="mt-2 h-4 w-2/3 rounded bg-slate-200" />
    <div className="mt-6 h-4 w-28 rounded bg-slate-200" />
  </div>
)

const EventSkeleton = () => (
  <div className="flex animate-pulse gap-4 rounded-2xl bg-white p-5 shadow-sm">
    <div className="h-16 w-16 shrink-0 rounded-xl bg-slate-200" />
    <div className="flex-1 space-y-3">
      <div className="h-5 w-3/4 rounded bg-slate-200" />
      <div className="h-4 w-1/2 rounded bg-slate-200" />
      <div className="h-4 w-full rounded bg-slate-200" />
    </div>
  </div>
)

export default function LoadingState({ variant = 'notice', count = 3, label = 'Loading…' }) {
  const Skeleton = variant === 'event' ? EventSkeleton : NoticeSkeleton
  const grid = variant === 'event' ? 'grid gap-5 md:grid-cols-2 lg:grid-cols-3' : 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
  return (
    <div role="status" aria-live="polite">
      <p className="sr-only">{label}</p>
      <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-500" aria-hidden="true">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-brand" />
        {label}
      </p>
      <div className={grid} aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <Skeleton key={i} />)}
      </div>
    </div>
  )
}
