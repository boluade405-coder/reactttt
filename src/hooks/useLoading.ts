import { useEffect, useState } from 'react'

export function useLoading(delayMs = 500, deps: unknown[] = []) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => {
      setLoading(false)
    }, delayMs)

    return () => window.clearTimeout(timer)
  }, [delayMs, ...deps])

  return loading
}

