export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export const dayMonth = (d) => ({
  day: new Date(d).toLocaleDateString('en-GB', { day: 'numeric', timeZone: 'UTC' }),
  month: new Date(d).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }),
})

// Full class strings so Tailwind can detect them
export const categoryStyles = {
  Workshop: { bar: 'border-t-blue-600', badge: 'bg-blue-50 text-blue-700', link: 'text-blue-700' },
  Recruitment: { bar: 'border-t-orange-500', badge: 'bg-orange-50 text-orange-700', link: 'text-orange-700' },
  Training: { bar: 'border-t-green-600', badge: 'bg-green-50 text-green-700', link: 'text-green-700' },
  Event: { bar: 'border-t-purple-600', badge: 'bg-purple-50 text-purple-700', link: 'text-purple-700' },
  Announcement: { bar: 'border-t-slate-600', badge: 'bg-slate-100 text-slate-700', link: 'text-slate-700' },
  // Event categories
  Learning: { bar: 'border-t-teal-600', badge: 'bg-teal-50 text-teal-700', link: 'text-teal-700' },
  Community: { bar: 'border-t-purple-600', badge: 'bg-purple-50 text-purple-700', link: 'text-purple-700' },
  Career: { bar: 'border-t-sky-600', badge: 'bg-sky-50 text-sky-700', link: 'text-sky-700' },
  Competition: { bar: 'border-t-rose-600', badge: 'bg-rose-50 text-rose-700', link: 'text-rose-700' },
}

export const defaultCategoryStyle = categoryStyles.Announcement

export const noticeStatusStyles = {
  Open: 'bg-emerald-50 text-emerald-700',
  Published: 'bg-slate-100 text-slate-600',
  'Closing Soon': 'bg-amber-50 text-amber-700',
  Closed: 'bg-red-50 text-red-700',
}

// Today as YYYY-MM-DD in the visitor's local time
const todayISO = () => {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Calculated from the date, so it never goes stale in the data file
export const getEventStatus = (date) => (date >= todayISO() ? 'Upcoming' : 'Past')

// Cover image for a notice or event: its own `image` field, else one matching its category
export const coverFor = (item) => item.image || `/images/covers/${String(item.category).toLowerCase()}.svg`
