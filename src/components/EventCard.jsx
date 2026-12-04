import Badge from './Badge'
import CoverImage from './CoverImage'
import { dayMonth, categoryStyles, defaultCategoryStyle } from '../utils'

export default function EventCard({ event }) {
  const { day, month } = dayMonth(event.date)
  const upcoming = event.status === 'Upcoming'
  const s = categoryStyles[event.category] || defaultCategoryStyle
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md">
      <div className="relative">
        <CoverImage item={event} className={`aspect-[16/9] ${upcoming ? '' : 'opacity-60 grayscale'}`} />
        <div className={`absolute left-3 top-3 flex h-14 w-14 flex-col items-center justify-center rounded-xl text-white shadow ${upcoming ? 'bg-brand' : 'bg-slate-500'}`}>
          <span className="text-xl font-bold leading-none">{day}</span>
          <span className="text-xs uppercase">{month}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap gap-2">
          <Badge className={s.badge}>{event.category}</Badge>
          <Badge className={upcoming ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}>{upcoming ? 'Upcoming' : 'Past'}</Badge>
        </div>
        <h3 className="text-lg font-bold leading-snug">{event.title}</h3>
        <p className="mt-1 text-sm text-slate-500">🕒 {event.time} · 📍 {event.location}</p>
        <p className="mt-2 text-slate-600">{event.description}</p>
      </div>
    </article>
  )
}
