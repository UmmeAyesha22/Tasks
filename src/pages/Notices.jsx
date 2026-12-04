import { useState } from 'react'
import Container from '../components/Container'
import PageHeader from '../components/PageHeader'
import NoticeCard from '../components/NoticeCard'
import FilterChip from '../components/FilterChip'
import Button from '../components/Button'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { useNotices } from '../hooks/useNotices'

export default function Notices() {
  const { notices, loading, error, retry } = useNotices()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('newest')

  // Derived from the fetched data, so they need no state of their own
  const categories = ['All', ...new Set(notices.map((n) => n.category))]
  const q = query.trim().toLowerCase()
  const filtered = notices.filter((n) =>
    (category === 'All' || n.category === category) &&
    `${n.title} ${n.description}`.toLowerCase().includes(q))
  const shown = sort === 'oldest' ? [...filtered].reverse() : filtered

  const clearFilters = () => { setQuery(''); setCategory('All') }

  let content
  if (loading) {
    content = <LoadingState count={6} label="Loading notices…" />
  } else if (error) {
    content = <ErrorState message="The notices could not be loaded. Please check that the API is running and try again." onRetry={retry} />
  } else if (notices.length === 0) {
    content = <EmptyState title="No notices yet">There are no notices available right now. Please check back later.</EmptyState>
  } else {
    content = (
      <>
        <div className="mb-3 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
          <input type="search" placeholder="Search notices" aria-label="Search notices" value={query} onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 md:max-w-xs" />
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => <FilterChip key={c} active={c === category} onClick={() => setCategory(c)}>{c}</FilterChip>)}
          </div>
          <select aria-label="Sort notices" value={sort} onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 md:ml-auto">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
        <p className="mb-5 text-sm text-slate-500">Showing {shown.length} of {notices.length} notices</p>
        {shown.length === 0 ? (
          <EmptyState title="No matching notices" action={<Button onClick={clearFilters} variant="ghost">Clear search &amp; filters</Button>}>
            No notices match your search or selected category.
          </EmptyState>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((n) => <NoticeCard key={n.id} notice={n} />)}
          </div>
        )}
      </>
    )
  }

  return (
    <>
      <PageHeader title="Notices" subtitle="The latest news, schedules, and announcements from YSSE (sample content)." />
      <Container className="py-8">{content}</Container>
    </>
  )
}
