import { useMemo } from 'react'
import { getEvents } from '../services/api'
import { getEventStatus } from '../utils'
import useFetch from './useFetch'

// All events with a derived `status` ("Upcoming" or "Past").
// Order: upcoming events soonest first, then past events most recent first.
export default function useEvents() {
  const { data, loading, error, retry } = useFetch(getEvents)
  const events = useMemo(() => {
    const withStatus = (data ?? []).map((e) => ({ ...e, status: getEventStatus(e.date) }))
    const upcoming = withStatus.filter((e) => e.status === 'Upcoming').sort((a, b) => a.date.localeCompare(b.date))
    const past = withStatus.filter((e) => e.status === 'Past').sort((a, b) => b.date.localeCompare(a.date))
    return [...upcoming, ...past]
  }, [data])
  return { events, loading, error, retry }
}
