import { Link } from 'react-router-dom'
import Badge from './Badge'
import CoverImage from './CoverImage'
import { formatDate, categoryStyles, defaultCategoryStyle, noticeStatusStyles } from '../utils'

export default function NoticeCard({ notice }) {
  const s = categoryStyles[notice.category] || defaultCategoryStyle
  return (
    <article className={`flex flex-col overflow-hidden rounded-2xl border-t-4 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${s.bar}`}>
      <CoverImage item={notice} className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge className={s.badge}>{notice.category}</Badge>
          <span className="text-sm text-slate-500">{formatDate(notice.date)}</span>
        </div>
        <h3 className="mt-3 text-xl font-bold leading-snug">{notice.title}</h3>
        <p className="mt-2 flex-1 text-slate-600">{notice.description}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <Link to={`/notices/${notice.id}`}
            className={`-mx-2 inline-flex min-h-11 items-center rounded-lg px-2 font-semibold transition hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${s.link}`}>
            Read More →
          </Link>
          {notice.status && <Badge className={noticeStatusStyles[notice.status] || noticeStatusStyles.Published}>{notice.status}</Badge>}
        </div>
      </div>
    </article>
  )
}
