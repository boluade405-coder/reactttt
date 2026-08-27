import React, { useEffect, useMemo, useState } from 'react'
import type { Taxpayer } from '../types'
import { TAXPAYERS, formatCurrency } from '../constants/data'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import IAChatInput from '../components/ui/IAChatInput'
import TaxpayersLoader from '../components/ui/TaxpayersLoader'
import { useLoading } from '../hooks/useLoading'
import heroTaxpayers from '../assets/hero-taxpayers.jpg'

type StatusFilter = 'All Status' | 'Filed' | 'Pending' | 'Overdue'
type SegmentFilter = 'All Segments' | 'Medium' | 'Emerging'

export default function TaxpayersPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All Status')
  const [segmentFilter, setSegmentFilter] = useState<SegmentFilter>('All Segments')
  const [searchMode, setSearchMode] = useState<'all'|'name'|'tin'|'risk'>('all')
  const [visible, setVisible] = useState(false)
  const [insightIndex, setInsightIndex] = useState(0)
  const [insightVisible, setInsightVisible] = useState(true)
  const [selectedTaxpayer, setSelectedTaxpayer] = useState<Taxpayer | null>(null)
  const [filterTrigger, setFilterTrigger] = useState(0)
  const filterLoading = useLoading(280, [filterTrigger])
  const showFilterSkeleton = filterTrigger > 0 && filterLoading

  const triggerFilter = () => setFilterTrigger((value) => value + 1)

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 3000)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const filtered = useMemo(
    () =>
      TAXPAYERS.filter(taxpayer => {
        const query = search.toLowerCase()
        let matchesSearch = true
        if (query) {
          if (searchMode === 'name') {
            matchesSearch = taxpayer.name.toLowerCase().includes(query)
          } else if (searchMode === 'tin') {
            matchesSearch = taxpayer.tin.toLowerCase().includes(query)
          } else if (searchMode === 'risk') {
            matchesSearch = taxpayer.riskScore.toString().includes(query)
          } else {
            matchesSearch =
              taxpayer.name.toLowerCase().includes(query) ||
              taxpayer.tin.toLowerCase().includes(query) ||
              taxpayer.office.toLowerCase().includes(query)
          }
        }
        const matchesStatus = statusFilter === 'All Status' || taxpayer.status === statusFilter
        const matchesSegment = segmentFilter === 'All Segments' || taxpayer.segment === segmentFilter
        return matchesSearch && matchesStatus && matchesSegment
      }),
    [search, statusFilter, segmentFilter, searchMode],
  )

  const counts = useMemo(
    () => ({
      total: TAXPAYERS.length,
      filed: TAXPAYERS.filter(taxpayer => taxpayer.status === 'Filed').length,
      pending: TAXPAYERS.filter(taxpayer => taxpayer.status === 'Pending').length,
      overdue: TAXPAYERS.filter(taxpayer => taxpayer.status === 'Overdue').length,
    }),
    [],
  )

  const averageRevenue = useMemo(() => {
    const filedTaxpayers = TAXPAYERS.filter(
      taxpayer => taxpayer.status === 'Filed' && taxpayer.revenue > 0,
    )
    return filedTaxpayers.reduce((sum, taxpayer) => sum + taxpayer.revenue, 0) / (filedTaxpayers.length || 1)
  }, [])

  const filingRate = Math.round((counts.filed / counts.total) * 100)
  const aiInsights = [
    `${counts.total} taxpayers are currently registered across the medium and emerging taxpayer portfolio.`,
    `${counts.filed} taxpayers have filed, placing the portfolio filing rate at ${filingRate}%.`,
    `${counts.pending} taxpayer${counts.pending !== 1 ? 's are' : ' is'} pending a filing decision and should be reviewed this cycle.`,
    `${counts.overdue} taxpayer${counts.overdue !== 1 ? 's are' : ' is'} overdue for filing. High-risk accounts need immediate follow-up.`,
    `Average revenue per filed taxpayer is ${formatCurrency(averageRevenue)}. Focus outreach on accounts with the strongest filing potential.`,
  ]

  useEffect(() => {
    let fadeTimer: number | undefined
    const rotationTimer = window.setInterval(() => {
      setInsightVisible(false)
      fadeTimer = window.setTimeout(() => {
        setInsightIndex(current => (current + 1) % aiInsights.length)
        setInsightVisible(true)
      }, 450)
    }, 6500)

    return () => {
      window.clearInterval(rotationTimer)
      if (fadeTimer) window.clearTimeout(fadeTimer)
    }
  }, [aiInsights.length])

  const kpiCards = [
    { label: 'TOTAL', value: counts.total, icon: 'trend', background: 'bg-gray-100', color: 'text-gray-700' },
    { label: 'FILED', value: counts.filed, icon: 'check', background: 'bg-green-100', color: 'text-green-600' },
    { label: 'PENDING', value: counts.pending, icon: 'clock', background: 'bg-amber-100', color: 'text-amber-500' },
    { label: 'OVERDUE', value: counts.overdue, icon: 'alert', background: 'bg-red-100', color: 'text-red-500' },
  ]

  function KPIIcon({ type, className }: { type: string; className: string }) {
    if (type === 'trend') {
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      )
    }

    if (type === 'check') {
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      )
    }

    if (type === 'clock') {
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      )
    }

    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-full">
            <TaxpayersLoader />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#2563EB]/10 blur-3xl" />

      <div className={`relative space-y-5 transition-all duration-500 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {kpiCards.map((card, index) => (
            <div
              key={card.label}
              className="nrs-card flex items-center gap-3 p-4 transition-all duration-500"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${card.background} ${card.color}`}>
                <KPIIcon type={card.icon} className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">{card.label}</p>
                <p className="mt-0.5 text-2xl font-semibold leading-none text-gray-900">{card.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative h-44 overflow-hidden rounded-xl">
          <img src={heroTaxpayers} alt="Taxpayers analytics" className="absolute inset-0 block h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 p-5 text-white">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/70">AI-POWERED MODULE</p>
            <h2 className="text-lg font-semibold">Medium & Emerging Taxpayers</h2>
            <p className="mt-0.5 text-xs text-white/70">Registrations, filings & revenue analytics</p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-xl bg-[#8B1A1A] px-5 py-4">
          <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
            <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/70">AI INSIGHT</p>
            <div className="relative min-h-[3rem]">
              <p
                key={insightIndex}
                className={`absolute inset-x-0 top-0 text-sm font-medium leading-relaxed text-white transition-all duration-500 ${
                  insightVisible ? 'animate-fade-up opacity-100' : '-translate-y-2 opacity-0'
                }`}
              >
                {aiInsights[insightIndex]}
              </p>
            </div>
          </div>
        </div>

        <div className="nrs-card space-y-3 p-4">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
              {
                /* Add interactive icons that toggle search mode */
              }
              <IAChatInput
                value={search}
                onChange={event => setSearch((event.target as HTMLInputElement).value)}
                placeholder={(() => {
                  if (searchMode === 'name') return 'Search taxpayers by name...'
                  if (searchMode === 'tin') return 'Search taxpayers by TIN...'
                  if (searchMode === 'risk') return 'Search taxpayers by risk...'
                  return 'Search by name, TIN or office...'
                })()}
                inputClassName="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-20 text-sm transition-all focus:border-[#8B1A1A] focus:outline-none focus:ring-2 focus:ring-[#8B1A1A]/10"
                alignRight
                icons={[
                  {
                    node: (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-3-3.87"/><path d="M4 21v-2a4 4 0 0 1 3-3.87"/><circle cx="12" cy="7" r="4"/></svg>
                    ),
                    onClick: () => { setSearchMode(s => s === 'name' ? 'all' : 'name'); triggerFilter() },
                    active: searchMode === 'name',
                    title: 'Search by name'
                  },
                  {
                    node: (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L3 7v6c0 5 3 9 9 11 6-2 9-6 9-11V7l-9-5z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
                    ),
                    onClick: () => { setSearchMode(s => s === 'risk' ? 'all' : 'risk'); triggerFilter() },
                    active: searchMode === 'risk',
                    title: 'Search by risk'
                  },
                  {
                    node: (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" ry="2"/><path d="M7 8h10"/><path d="M7 12h6"/></svg>
                    ),
                    onClick: () => { setSearchMode(s => s === 'tin' ? 'all' : 'tin'); triggerFilter() },
                    active: searchMode === 'tin',
                    title: 'Search by TIN'
                  }
                ]}
              />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(['All Status', 'Filed', 'Pending', 'Overdue'] as StatusFilter[]).map(filter => (
              <button
                type="button"
                key={filter}
                onClick={() => { setStatusFilter(filter); triggerFilter() }}
                className={`pill-btn ${statusFilter === filter ? 'pill-btn-active' : 'pill-btn-inactive'}`}
              >
                {filter}
              </button>
            ))}
            <div className="h-5 w-px bg-gray-200" />
            {(['All Segments', 'Medium', 'Emerging'] as SegmentFilter[]).map(filter => (
              <button
                type="button"
                key={filter}
                onClick={() => { setSegmentFilter(filter); triggerFilter() }}
                className={`pill-btn ${segmentFilter === filter ? 'pill-btn-active' : 'pill-btn-inactive'}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="nrs-card p-5">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-base font-semibold text-gray-800">Taxpayer Roster</p>
              <p className="mt-0.5 text-xs text-gray-400">
                {showFilterSkeleton ? <span className="skeleton inline-block h-3 w-24 rounded" /> : `${filtered.length} registered accounts`}
              </p>
            </div>
            <p className="text-xs uppercase tracking-wide text-gray-500">Tap a row to view details</p>
          </div>

          {showFilterSkeleton ? (
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div data-lenis-prevent aria-label="Taxpayer roster loading results" className="max-h-[430px] overflow-y-auto overscroll-contain">
                <table className="min-w-full text-xs">
                  <thead className="bg-white">
                    <tr className="sticky top-0 z-10 border-b border-gray-200 bg-white">
                      <th className="px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">Taxpayer</th>
                      <th className="px-2 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">TIN</th>
                      <th className="px-2 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">Segment</th>
                      <th className="px-2 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-500">Revenue</th>
                      <th className="px-2 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-500">Risk</th>
                      <th className="px-2 py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-gray-500">Status</th>
                      <th className="px-3 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-500">Last Filed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#8B1A1A]/40">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <tr key={idx} className="border-b border-gray-100">
                        <td className="px-3 py-3"><span className="skeleton inline-block h-3 w-24 rounded" /></td>
                        <td className="px-2 py-3"><span className="skeleton inline-block h-3 w-16 rounded" /></td>
                        <td className="px-2 py-3"><span className="skeleton inline-block h-3 w-20 rounded" /></td>
                        <td className="px-2 py-3 text-right"><span className="skeleton inline-block h-3 w-14 rounded ml-auto" /></td>
                        <td className="px-2 py-3 text-right"><span className="skeleton inline-block h-3 w-10 rounded ml-auto" /></td>
                        <td className="px-2 py-3 text-center"><span className="skeleton inline-block h-3 w-12 rounded mx-auto" /></td>
                        <td className="px-3 py-3 text-right"><span className="skeleton inline-block h-3 w-16 rounded ml-auto" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-400">No taxpayers match your filters.</div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div data-lenis-prevent aria-label="Taxpayer roster results" className="max-h-[430px] overflow-y-auto overscroll-contain">
                <table className="min-w-full text-xs">
                  <thead className="bg-white">
                    <tr className="sticky top-0 z-10 border-b border-gray-200 bg-white">
                      <th className="px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">Taxpayer</th>
                      <th className="px-2 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">TIN</th>
                      <th className="px-2 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">Segment</th>
                      <th className="px-2 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-500">Revenue</th>
                      <th className="px-2 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-500">Risk</th>
                      <th className="px-2 py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-gray-500">Status</th>
                      <th className="px-3 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-500">Last Filed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#8B1A1A]/40">
                    {filtered.map(taxpayer => {
                      const statusColors = {
                        Filed: 'bg-green-100 text-green-700',
                        Pending: 'bg-amber-100 text-amber-700',
                        Overdue: 'bg-red-100 text-red-600',
                      }
                      const riskColor = taxpayer.riskScore >= 60 ? 'text-red-500' : taxpayer.riskScore >= 40 ? 'text-amber-500' : 'text-green-600'

                      return (
                        <tr
                          key={taxpayer.id}
                          className="group cursor-pointer transition-colors hover:bg-gray-50/80"
                          onClick={() => setSelectedTaxpayer(taxpayer)}
                        >
                          <td className="px-3 py-3">
                            <div className="flex items-center gap-2">
                              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[#8B1A1A] text-[10px] font-semibold text-white">{taxpayer.name[0]}</div>
                              <p className="text-[11px] font-semibold leading-tight text-gray-900">{taxpayer.name}</p>
                            </div>
                          </td>
                          <td className="px-2 py-3 font-mono text-[10px] text-gray-400">{taxpayer.tin}</td>
                          <td className="px-2 py-3"><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${taxpayer.segment === 'Medium' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-600'}`}>{taxpayer.segment}</span></td>
                          <td className="px-2 py-3 text-right text-[11px] font-semibold text-gray-800">{taxpayer.revenue > 0 ? `₦${formatCurrency(taxpayer.revenue)}` : '-'}</td>
                          <td className="px-2 py-3 text-right"><span className={`text-xs font-semibold ${riskColor}`}>{taxpayer.riskScore}</span></td>
                          <td className="px-2 py-3 text-center"><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusColors[taxpayer.status]}`}>{taxpayer.status}</span></td>
                          <td className="px-3 py-3 text-right text-[10px] text-gray-400">{taxpayer.lastFiled}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <Dialog open={Boolean(selectedTaxpayer)} onOpenChange={open => !open && setSelectedTaxpayer(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedTaxpayer?.name ?? 'Taxpayer details'}</DialogTitle>
              <DialogDescription>Detailed information for the selected taxpayer.</DialogDescription>
            </DialogHeader>
            {selectedTaxpayer ? (
              <div className="grid gap-4 pt-4 text-sm text-gray-700 sm:grid-cols-2">
                <div className="space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <p className="text-[11px] uppercase tracking-widest text-gray-500">TIN</p>
                  <p className="font-semibold text-gray-900">{selectedTaxpayer.tin}</p>
                </div>
                <div className="space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <p className="text-[11px] uppercase tracking-widest text-gray-500">Office</p>
                  <p className="font-semibold text-gray-900">{selectedTaxpayer.office}</p>
                </div>
                <div className="space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <p className="text-[11px] uppercase tracking-widest text-gray-500">Segment</p>
                  <p className="font-semibold text-gray-900">{selectedTaxpayer.segment}</p>
                </div>
                <div className="space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <p className="text-[11px] uppercase tracking-widest text-gray-500">Status</p>
                  <p className="font-semibold text-gray-900">{selectedTaxpayer.status}</p>
                </div>
                <div className="space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <p className="text-[11px] uppercase tracking-widest text-gray-500">Revenue</p>
                  <p className="font-semibold text-gray-900">{selectedTaxpayer.revenue > 0 ? `₦${formatCurrency(selectedTaxpayer.revenue)}` : '-'}</p>
                </div>
                <div className="space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <p className="text-[11px] uppercase tracking-widest text-gray-500">Risk score</p>
                  <p className="font-semibold text-gray-900">{selectedTaxpayer.riskScore}</p>
                </div>
                <div className="space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-4 sm:col-span-2">
                  <p className="text-[11px] uppercase tracking-widest text-gray-500">Last filed</p>
                  <p className="font-semibold text-gray-900">{selectedTaxpayer.lastFiled}</p>
                </div>
              </div>
            ) : null}
          </DialogContent>
        </Dialog>

        <p className="pb-2 text-center text-xs text-gray-400">Showing {filtered.length} of {TAXPAYERS.length} taxpayers</p>
      </div>
    </div>
  )
}
