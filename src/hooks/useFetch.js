import { useEffect, useState } from 'react'

// Generic data-fetching hook.
// `fetcher` must be a stable function (module-level or wrapped in useCallback)
// that accepts an AbortSignal and returns a Promise.
export default function useFetch(fetcher) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0) // bumping this re-runs the effect (Retry)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetcher(controller.signal)
      .then((result) => setData(result))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    // Cancel the request if the component unmounts or the effect re-runs
    return () => controller.abort()
  }, [fetcher, attempt])

  const retry = () => setAttempt((n) => n + 1)
  return { data, loading, error, retry }
}
