export default function EmptyState({ title, children, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
      <p className="mb-2 text-3xl" aria-hidden="true">📭</p>
      {title && <h3 className="text-lg font-bold text-ink">{title}</h3>}
      <p>{children}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  )
}
