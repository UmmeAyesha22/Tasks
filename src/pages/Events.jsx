import { useState } from 'react'
import Container from '../components/Container'
import PageHeader from '../components/PageHeader'
import EventCard from '../components/EventCard'
import FilterChip from '../components/FilterChip'
import Button from '../components/Button'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import useEvents from '../hooks/useEvents'

const statuses = ['All', 'Upcoming', 'Past']

export default function Events() {
  const { events, loading, error, retry } = useEvents()
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')

  const categories = ['All', ...new Set(events.map((e) => e.category))]
  const shown = events.filter((e) =>
    (category === 'All' || e.category === category) &&
    (status === 'All' || e.status === status))
  const filtersActive = category !== 'All' || status !== 'All'
  const resetFilters = () => { setCategory('All'); setStatus('All') }

  let content
  if (loading) {
    content = <LoadingState variant="event" count={6} label="Loading events…" />
  } else if (error) {
    content = <ErrorState message="The events could not be loaded. Please check that the API is running and try again." onRetry={retry} />
  } else if (events.length === 0) {
    content = <EmptyState title="No events yet">There are no events available right now. Please check back later.</EmptyState>
  } else {
    const noUpcomingOnly = status === 'Upcoming' && category === 'All'
    content = (
      <>
        <div className="mb-3 space-y-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by status">
            <span className="mr-1 text-sm font-semibold text-slate-500">Status:</span>
            {statuses.map((s) => <FilterChip key={s} active={s === status} onClick={() => setStatus(s)}>{s}</FilterChip>)}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
            <span className="mr-1 text-sm font-semibold text-slate-500">Category:</span>
            {categories.map((c) => <FilterChip key={c} active={c === category} onClick={() => setCategory(c)}>{c}</FilterChip>)}
          </div>
        </div>
        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="text-sm text-slate-500">Showing {shown.length} of {events.length} events</p>
          {filtersActive && <button type="button" onClick={resetFilters} className="text-sm font-semibold text-brand underline hover:text-brand-dark">Reset filters</button>}
        </div>
        {shown.length === 0 ? (
          <EmptyState
            title={noUpcomingOnly ? 'No upcoming events' : 'No matching events'}
            action={<Button onClick={resetFilters} variant="ghost">Reset filters</Button>}>
            {noUpcomingOnly
              ? 'There are no upcoming events scheduled right now. Check back soon or browse past events.'
              : 'No events match the selected filters.'}
          </EmptyState>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        )}
        <p className="mt-6 text-sm text-slate-500">All events shown are fictional sample content for a design exercise.</p>
      </>
    )
  }

  return (
    <>
      <PageHeader title="Events" subtitle="Workshops, sessions and community activities from YSSE (sample content)." />
      <Container className="py-8">{content}</Container>
    </>
  )
}
