import React from 'react'
import NRSLogo from '../features/NRSLogo'

export default function TaxpayersLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ash" role="status" aria-label="Loading taxpayers page">
      <div className="flex flex-col items-center gap-4">
        <NRSLogo className="h-20 sm:h-24 animate-pulse" />
        <div className="text-sm text-slate-500">Loading taxpayers…</div>
      </div>
    </div>
  )
}
