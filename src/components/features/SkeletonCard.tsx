import React from 'react'

export function SkeletonKPI() {
  return (
    <div className="nrs-card p-5 flex items-center gap-4">
      <div className="skeleton w-10 h-10 rounded-lg" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-3 w-16 rounded" />
        <div className="skeleton h-7 w-24 rounded" />
        <div className="skeleton h-3 w-32 rounded" />
      </div>
    </div>
  )
}

export function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 px-4 py-4 border-b border-gray-100">
      <div className="skeleton w-9 h-9 rounded-full" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-3 w-40 rounded" />
        <div className="skeleton h-2.5 w-28 rounded" />
      </div>
      <div className="skeleton h-5 w-16 rounded-full" />
      <div className="skeleton h-5 w-12 rounded" />
    </div>
  )
}

export function SkeletonBlock({ className = '' }: { className?: string }) {
  return <div className={`skeleton rounded-xl ${className}`} />
}

export default function SkeletonCard() {
  return (
    <div className="nrs-card p-5 space-y-3">
      <div className="skeleton h-4 w-3/4 rounded" />
      <div className="skeleton h-3 w-1/2 rounded" />
      <div className="skeleton h-24 w-full rounded-lg" />
    </div>
  )
}

