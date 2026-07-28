import React, { useState, useEffect, Suspense, lazy, ComponentType } from 'react'

// Lazy reference — will be assigned after dynamic import
let HighchartsInstance: typeof import('highcharts') | null = null
let HighchartsReactComponent: ComponentType<any> | null = null
let loadPromise: Promise<void> | null = null

function loadHighcharts(): Promise<void> {
  if (loadPromise) return loadPromise
  loadPromise = Promise.all([
    import('highcharts'),
    import('highcharts-react-official'),
    import('highcharts/highcharts-3d'),
    import('highcharts/modules/accessibility'),
  ]).then(([hc, hcReact]) => {
    HighchartsInstance = (hc as any).default ?? hc
    HighchartsReactComponent = (hcReact as any).default ?? hcReact
  })
  return loadPromise
}

interface LazyHighchartsReactProps {
  options: Highcharts.Options
}

export default function LazyHighchartsReact({ options }: LazyHighchartsReactProps) {
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    loadHighcharts()
      .then(() => {
        if (!cancelled) setReady(true)
      })
      .catch((err) => {
        if (!cancelled) setError(err?.message || 'Failed to load chart library')
      })
    return () => { cancelled = true }
  }, [])

  if (error) {
    return (
      <div className="flex items-center justify-center h-[300px] bg-red-50 rounded-3xl">
        <p className="text-xs text-red-500 font-medium">{error}</p>
      </div>
    )
  }

  if (!ready || !HighchartsInstance || !HighchartsReactComponent) {
    return (
      <div className="flex items-center justify-center h-[300px] bg-slate-50 rounded-3xl animate-pulse">
        <div className="flex flex-col items-center gap-2">
          <svg className="w-8 h-8 text-slate-300 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
            <path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" className="opacity-75" />
          </svg>
          <span className="text-xs text-slate-400 font-medium">Loading chart...</span>
        </div>
      </div>
    )
  }

  return <HighchartsReactComponent highcharts={HighchartsInstance} options={options} />
}