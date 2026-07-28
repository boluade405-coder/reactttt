import { useEffect, useState } from 'react'

export function useLoading(delayMs = 500) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false)
    }, delayMs)

    return () => window.clearTimeout(timer)
  }, [delayMs])

  return loading
}

