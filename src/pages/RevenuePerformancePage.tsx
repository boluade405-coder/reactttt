import React, { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLoading } from '../hooks/useLoading'
import { ETO_OPTIONS, REVENUE_PERFORMANCE_ROWS, formatCurrency } from '../constants/data'
import { SkeletonBlock, SkeletonRow } from '../components/features/SkeletonCard'
import NigeriaHeatMap from '../components/features/NigeriaHeatMap'
import { Maximize2 } from 'lucide-react'
import AnnualTargetCard from '../components/features/AnnualTargetCard'
import SmallKPICard from '../components/features/SmallKPICard'
import type { RevenuePerformanceRow } from '../types'
import IAChatInput from '../components/ui/IAChatInput'


function PercentBar({ percent, mounted }: { percent: number; mounted: boolean }) {
  const color = percent >= 60 ? '#16a34a' : percent >= 40 ? '#f59e0b' : '#8B1A1A'
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-24 bg-gray-200 dark:bg-slate-600 rounded-full overflow-hidden flex-shrink-0">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: mounted ? `${percent}%` : '0%', background: color }}
        />
      </div>
      <span className="text-xs font-semibold" style={{ color }}>{percent}%</span>
    </div>
  )
}

export default function RevenuePerformancePage() {
  const navigate = useNavigate()
  const loading = useLoading(850)
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [sortKey, setSortKey] = useState<keyof RevenuePerformanceRow>('percent')
  const [sortAsc, setSortAsc] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (!loading) {
      const t = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(t)
    }
  }, [loading])

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setMounted(true), 200)
      return () => clearTimeout(t)
    }
  }, [visible])

  const totalTarget = REVENUE_PERFORMANCE_ROWS.reduce((a, b) => a + b.target, 0)
  const totalCollected = REVENUE_PERFORMANCE_ROWS.reduce((a, b) => a + b.collected, 0)
  const overallPercent = Math.round((totalCollected / totalTarget) * 100)

  const sorted = [...REVENUE_PERFORMANCE_ROWS]
    .filter(r => !search || r.office.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const av = a[sortKey] as number
      const bv = b[sortKey] as number
      return sortAsc ? av - bv : bv - av
    })

  const officeRouteMap = useMemo(() => {
    return ETO_OPTIONS.reduce<Record<string, string>>((map, option) => {
      map[option.label] = option.id
      return map
    }, {})
  }, [])

  const handleSort = (key: keyof RevenuePerformanceRow) => {
    if (sortKey === key) setSortAsc(a => !a)
    else { setSortKey(key); setSortAsc(false) }
  }

  if (loading) {
    return (
      <div className="space-y-5">
        <SkeletonBlock className="h-12 w-64" />
        <div className="grid grid-cols-3 gap-4">
          {[1,2,3].map(i => <SkeletonBlock key={i} className="h-24" />)}
        </div>
        <SkeletonBlock className="h-12" />
        {[1,2,3,4,5,6].map(i => <SkeletonRow key={i} />)}
      </div>
    )
  }

  return (
    <div className={`space-y-5 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#8B1A1A]">Revenue Performance</h1>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">Targets, collections & variance by tax office · 2026</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 xl:grid-cols-[0.6fr_0.5fr] gap-5">
        <AnnualTargetCard
          title="ANNUAL TARGET"
          value={`₦${formatCurrency(totalTarget)}`}
          updatedDate="Updated july 24 2026"
          ytdProgress={`${overallPercent}%`}
        />

        <div className="flex flex-col gap-5">
          <SmallKPICard
            value={`₦${formatCurrency(totalCollected)}`}
            showTitle={false}
          />
          <SmallKPICard
            title="OVERALL ACHIEVEMENT"
            value={`${overallPercent}%`}
            subtitle="Aggregate performance rate"
            showTitle={true}
          />
        </div>
      </div>

      {/* Overall Progress */}
      <div className="nrs-card px-5 py-4 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">National Collection Progress</span>
          <span className="text-sm font-semibold text-[#8B1A1A]">{overallPercent}%</span>
        </div>
        <div className="progress-bar-track dark:bg-slate-700">
          <div className="progress-bar-fill" style={{ width: mounted ? `${overallPercent}%` : '0%' }} />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-xs text-gray-400 dark:text-slate-500">₦0</span>
          <span className="text-xs text-gray-400 dark:text-slate-500">₦{formatCurrency(totalCollected)} collected</span>
          <span className="text-xs text-gray-400 dark:text-slate-500">₦{formatCurrency(totalTarget)} target</span>
        </div>
      </div>

      {/* Nigeria Heat Map — placed under National Collection Progress */}
      <div className="relative">
        <NigeriaHeatMap showLocalFullscreenButton={false} />
        <button
          onClick={() => {
            const fullscreenTarget = document.documentElement
            const fullscreenRequest = fullscreenTarget.requestFullscreen?.()
            if (fullscreenRequest) {
              fullscreenRequest.catch(() => {}).finally(() => navigate('/fullscreen-map'))
            } else {
              navigate('/fullscreen-map')
            }
          }}
          aria-label="Enter fullscreen map"
          className="absolute right-3 top-3 z-40 rounded-full bg-white border border-gray-100 text-[#8B1A1A] px-3 py-2 text-xs font-semibold shadow-sm hover:bg-gray-50"
        >
          Enter Fullscreen
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <IAChatInput
          value={search}
          onChange={e => setSearch((e.target as HTMLInputElement).value)}
          placeholder="Filter by tax office..."
          inputClassName="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-800 dark:text-slate-200 dark:placeholder-slate-500 focus:outline-none focus:border-[#8B1A1A] focus:ring-2 focus:ring-[#8B1A1A]/10 transition-all"
        />
      </div>

      {/* Table */}
      <div className="nrs-card overflow-hidden dark:bg-slate-800 dark:border-slate-700">
        {/* Table Header */}
        <div className="hidden sm:grid grid-cols-[1.5fr_1fr_1fr_1fr_100px_1fr] gap-3 px-5 py-3 bg-gray-50 dark:bg-slate-700/50 border-b border-gray-100 dark:border-slate-700 text-[10px] font-semibold text-gray-400 dark:text-slate-400 uppercase tracking-widest">
          {[
            { key: 'office', label: 'Tax Office' },
            { key: 'target', label: 'Target' },
            { key: 'collected', label: 'Collected' },
            { key: 'percent', label: 'Achievement' },
            { key: 'previousYear', label: 'Prev. Year' },
            { key: 'variance', label: 'Variance' },
          ].map(col => (
            <button
              key={col.key}
              onClick={() => handleSort(col.key as keyof RevenuePerformanceRow)}
              className="flex items-center gap-1 hover:text-gray-700 dark:hover:text-slate-200 transition-colors"
            >
              {col.label}
              {sortKey === col.key && (
                <svg className={`w-3 h-3 transition-transform ${sortAsc ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 15l-6-6-6 6"/></svg>
              )}
            </button>
          ))}
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-50 dark:divide-slate-700">
          {sorted.map((row, idx) => {
            const officeId = officeRouteMap[row.office]
            return (
              <div
                key={row.office}
                className="grid grid-cols-[1.5fr_1fr_1fr_1fr_100px_1fr] gap-3 px-5 py-4 items-center hover:bg-gray-50/60 dark:hover:bg-slate-700/40 transition-colors cursor-pointer"
                style={{ transitionDelay: `${idx * 40}ms`, opacity: visible ? 1 : 0 }}
                onClick={() => officeId && navigate(`/office/${officeId}`)}>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-200">{row.office}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 sm:hidden font-semibold uppercase">Target</p>
                <p className="text-sm font-medium text-gray-700 dark:text-slate-300">₦{formatCurrency(row.target)}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 sm:hidden font-semibold uppercase">Collected</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-200">₦{formatCurrency(row.collected)}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 sm:hidden font-semibold uppercase">Achievement</p>
                <PercentBar percent={row.percent} mounted={mounted} />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 sm:hidden font-semibold uppercase">Prev. Year</p>
                <p className="text-sm text-gray-500 dark:text-slate-400">₦{formatCurrency(row.previousYear)}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 sm:hidden font-semibold uppercase">Variance</p>
                <p className={`text-sm font-semibold ${row.variance >= 0 ? 'text-green-600' : 'text-[#8B1A1A]'}`}>
                  {row.variance >= 0 ? '+' : ''}₦{formatCurrency(row.variance)}
                </p>
              </div>
            </div>
           )})}
        </div>
      </div>
    </div>
  )
}

