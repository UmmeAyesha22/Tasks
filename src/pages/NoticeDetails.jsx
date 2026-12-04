import { useParams } from 'react-router-dom'
import Container from '../components/Container'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import Badge from '../components/Badge'
import CoverImage from '../components/CoverImage'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { useNotice } from '../hooks/useNotices'
import { formatDate, categoryStyles, defaultCategoryStyle, noticeStatusStyles } from '../utils'

export default function NoticeDetails() {
  const { id } = useParams()
  const { notice: n, loading, error, retry } = useNotice(id)

  if (loading) {
    return <Container className="max-w-md py-16"><LoadingState count={1} label="Loading notice…" /></Container>
  }
  if (error && error.status !== 404) {
    return (
      <Container className="space-y-5 py-16">
        <ErrorState message="This notice could not be loaded. Please check that the API is running and try again." onRetry={retry} />
        <div className="text-center"><Button to="/notices" variant="ghost">Back to Notices</Button></div>
      </Container>
    )
  }
  if (error || !n) {
    return (
      <Container className="space-y-5 py-16 text-center">
        <EmptyState>Notice not found. No notice exists with ID "{id}".</EmptyState>
        <Button to="/notices">Back to Notices</Button>
      </Container>
    )
  }

  const s = categoryStyles[n.category] || defaultCategoryStyle
  const paragraphs = n.details?.length ? n.details : [n.description]
  return (
    <>
      <PageHeader title={n.title} subtitle={`${n.category} · ${formatDate(n.date)}`} />
      <Container className="py-8">
        <article className={`max-w-3xl overflow-hidden rounded-2xl border-t-4 bg-white shadow-sm ${s.bar}`}>
          <CoverImage item={n} className="aspect-[16/7]" />
          <div className="space-y-4 p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            <Badge className={s.badge}>{n.category}</Badge>
            {n.status && <Badge className={noticeStatusStyles[n.status] || noticeStatusStyles.Published}>{n.status}</Badge>}
          </div>
          {paragraphs.map((para, i) => <p key={i} className="text-slate-700">{para}</p>)}
          <p className="text-sm text-slate-500">Sample notice for a design exercise.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button to="/notices">← Back to Notices</Button>
            <Button to="/contact" variant="ghost">Ask a Question</Button>
          </div>
          </div>
        </article>
      </Container>
    </>
  )
}
