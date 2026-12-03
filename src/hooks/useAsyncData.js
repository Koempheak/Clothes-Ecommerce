import { useCallback, useEffect, useState } from 'react'

/**
 * Small data-fetching helper.
 *
 * `loader` receives an AbortSignal and must return a promise. Pass every value the
 * loader depends on inside `deps` so the request is repeated when they change.
 */
export function useAsyncData(loader, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  const reload = useCallback(() => setAttempt((value) => value + 1), [])

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    setLoading(true)
    setError(null)

    loader(controller.signal)
      .then((result) => {
        if (!active) return
        setData(result)
        setLoading(false)
      })
      .catch((caught) => {
        if (!active || caught.name === 'AbortError') return
        setError(caught)
        setLoading(false)
      })

    return () => {
      active = false
      controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt])

  return { data, loading, error, reload }
}

export default useAsyncData
