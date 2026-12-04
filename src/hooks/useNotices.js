import { useCallback, useMemo } from 'react'
import { getNotice, getNotices } from '../services/api'
import useFetch from './useFetch'

// All notices, newest first.
export function useNotices() {
  const { data, loading, error, retry } = useFetch(getNotices)
  const notices = useMemo(
    () => [...(data ?? [])].sort((a, b) => b.date.localeCompare(a.date)),
    [data],
  )
  return { notices, loading, error, retry }
}

// One notice by id (used by the details page).
export function useNotice(id) {
  const fetcher = useCallback((signal) => getNotice(id, signal), [id])
  const { data, loading, error, retry } = useFetch(fetcher)
  return { notice: data, loading, error, retry }
}
