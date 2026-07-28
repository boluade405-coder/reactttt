import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useLoading } from '../hooks/useLoading'
import { ETO_OPTIONS, ETO_PERFORMANCE, TAX_OFFICES, formatCurrency, formatLargeNumber, getTaxOfficeIdForEto } from '../constants/data'
import { SkeletonKPI, SkeletonBlock } from '../components/features/SkeletonCard'
import TaxOfficeWidget from '../components/features/TaxOfficeWidget'
import RadialGauge from '../components/features/RadialGauge'
import TopTaxTypeCard from '../components/features/TopTaxTypeCard'
import StateReportTable from '../components/features/StateReportTable'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import KPIcardBg from '../assets/KPIcard.png'

interface KPIProps {
  label: string
  value: string
  sub: string
  iconType: 'trend' | 'target' | 'alert'
  negative?: boolean
  hero?: boolean
  showBackground?: boolean
  backgroundOpacity?: number
}

function KPICard({ label, value, sub, iconType, negative, hero = false, showBackground = true, backgroundOpacity = 0.12, className }: KPIProps & { className?: string }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { const t = setTimeout(() => setMounted(true), 100); return () => clearTimeout(t) }, [])

  const iconMap = {
    trend: { bg: 'bg-green-100', color: 'text-green-600', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg> },
    target: { bg: 'bg-blue-100', color: 'text-blue-500', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg> },
    alert: { bg: 'bg-red-100', color: 'text-[#8B1A1A]', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> },
  }

  const { bg, color, icon } = iconMap[iconType]
  const heroClasses = hero ? 'revenue-kpi-hero-card shadow-sm' : ''
  const labelClasses = hero ? 'text-red-100/80' : 'text-gray-400'
  const valueClasses = hero ? 'text-white' : negative ? 'text-[#8B1A1A]' : 'text-gray-900'
  const subClasses = hero ? 'text-red-50/80' : 'text-gray-500'
  const iconClasses = hero ? 'bg-white/15 text-white' : `${bg} ${color}`

  return (
    <div className={`nrs-card p-5 kpi-card transition-all duration-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} ${heroClasses} ${className ?? ''}`}>
      {showBackground && (
        <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ backgroundImage: `url(${KPIcardBg})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: backgroundOpacity }} />
      )}
      <div className="relative flex items-start gap-4">
        <div className={`w-10 h-10 rounded-xl ${iconClasses} flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-[10px] font-semibold uppercase tracking-widest ${labelClasses}`}>{label}</p>
          <p className={`text-2xl font-semibold mt-1 leading-none ${valueClasses}`}>{value}</p>
          <p className={`text-xs mt-1 ${subClasses}`}>{sub}</p>
        </div>
      </div>
    </div>
  )
}


export default function RevenueAnalyticsPage() {
  const loading = useLoading(800)
  const navigate = useNavigate()
  const [selectedETO, setSelectedETO] = useState('abakaliki')
  const [etoDropOpen, setEtoDropOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [progressWidth, setProgressWidth] = useState(0)

  const perf = ETO_PERFORMANCE[selectedETO]
  const etoLabel = ETO_OPTIONS.find(e => e.id === selectedETO)?.label || ''
  const selectedOfficeId = getTaxOfficeIdForEto(selectedETO) ?? TAX_OFFICES[0].id

  const NIGERIA_STATES_DATA = TAX_OFFICES.map((office) => ({
    state: office.state.replace(" State", ""),
    change: office.ytdGrowth,
  }));

  useEffect(() => {
    if (!loading) {
      const t = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(t)
    }
  }, [loading])

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setProgressWidth(perf.achievedPercent), 200)
      return () => clearTimeout(t)
    }
    setProgressWidth(0)
  }, [visible, perf])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between">
          <SkeletonBlock className="h-12 w-56" />
          <SkeletonBlock className="h-10 w-40" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SkeletonKPI /><SkeletonKPI /><SkeletonKPI />
        </div>
        <SkeletonBlock className="h-24" />
        <SkeletonBlock className="h-64" />
      </div>
    )
  }

  return (
    <div className={`space-y-6 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
      {/* Page Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold text-[#8B1A1A]">Revenue Dashboard Analytics</h1>
          <p className="text-sm text-gray-500 mt-0.5">Revenue performance and collections reports</p>
        </div>
        {/* ETO Selector */}
        <div className="relative">
          <button
            onClick={() => setEtoDropOpen(o => !o)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-800 hover:border-gray-300 transition-colors shadow-sm min-w-[180px] justify-between"
          >
            {etoLabel}
            <svg className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${etoDropOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          {etoDropOpen && (
            <div className="absolute top-full mt-1 right-0 bg-white border border-gray-200 rounded-xl shadow-lg z-20 min-w-[200px] py-1.5 animate-[slideDown_0.2s_ease]">
              {ETO_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => { setSelectedETO(opt.id); setEtoDropOpen(false) }}
                  className={`w-full px-4 py-2.5 text-left text-sm font-medium transition-colors hover:bg-gray-50
                    ${selectedETO === opt.id ? 'text-[#8B1A1A] bg-red-50' : 'text-gray-700'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ETO Label */}
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest -mt-3">{etoLabel}</p>

      {/* KPI Cards and Performance Summary */}
      <div className="grid grid-cols-1 gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <KPICard
            label="YTD Revenue"
            value={`${formatCurrency(perf.ytdRevenue)}`}
            sub="Total collected year-to-date"
            iconType="trend"
            hero
            showBackground={false}
          />
          <KPICard
            label="Revenue Target"
            value={`${formatCurrency(perf.revenueTarget)}`}
            sub="Annual collection target"
            iconType="target"
            backgroundOpacity={0.25}
          />
          <KPICard
            label="Outstanding"
            value={`${formatCurrency(perf.outstanding)}`}
            sub="Remaining to hit target"
            iconType="alert"
            negative
            showBackground={false}
          />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="nrs-card px-6 py-5">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex-shrink-0">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">PREVIOUS YEAR</p>
            <p className="text-lg font-semibold text-gray-900 mt-0.5">{formatLargeNumber(perf.previousYear)}</p>
          </div>
          <div className="h-8 w-px bg-gray-200"/>
          <div className="flex-shrink-0">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">ACHIEVED</p>
            <p className="text-lg font-semibold text-[#8B1A1A] mt-0.5">{perf.achievedPercent}%</p>
          </div>
          <div className="flex-1 min-w-[120px] md:min-w-[320px]">
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${progressWidth}%` }} />
            </div>
          </div>
          <div className="flex-shrink-0 text-right">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">REMAINING</p>
            <p className="text-lg font-semibold text-gray-400 mt-0.5">{perf.remainingPercent}%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RadialGauge />
        <TopTaxTypeCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(520px,0.9fr)] gap-6">
        <div>
           <TaxOfficeWidget initialOfficeId={selectedOfficeId} hideLegend hideScale hidePeriod hideZoom />
        </div>
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <h3 className="text-gray-900 text-sm font-semibold mb-1">Fastest Growing States</h3>
            <p className="text-gray-400 text-xs mb-4">Top 8 by MoM revenue growth %</p>
            <div className="space-y-2.5">
              {[...NIGERIA_STATES_DATA].sort((a, b) => b.change - a.change).slice(0, 8).map((s, i) => (
                <div key={s.state} className="flex items-center gap-3">
                  <span className="text-gray-400 text-xs w-4">{i + 1}</span>
                  <span className="text-gray-500 text-xs w-24 truncate">{s.state}</span>
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: `${(s.change / Math.max(...[...NIGERIA_STATES_DATA].sort((a, b) => b.change - a.change).slice(0, 8).map(x => x.change), 1)) * 100}%` }} />
                  </div>
                  <span className="text-green-600 text-xs font-medium w-12 text-right">+{s.change}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <h3 className="text-gray-900 text-sm font-semibold mb-1">States Needing Attention</h3>
            <p className="text-gray-400 text-xs mb-4">Lowest growth / declining offices</p>
            <div className="space-y-2.5">
              {[...NIGERIA_STATES_DATA].sort((a, b) => a.change - b.change).slice(0, 8).map((s, i) => {
                const isNeg = s.change < 0;
                return (
                  <div key={s.state} className="flex items-center gap-3">
                    <span className="text-gray-400 text-xs w-4">{i + 1}</span>
                    <span className="text-gray-500 text-xs w-24 truncate">{s.state}</span>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full transition-all", isNeg ? "bg-[#8B1A1A]" : "bg-gray-400")} style={{ width: `${(Math.abs(s.change) / Math.max(...[...NIGERIA_STATES_DATA].sort((a, b) => a.change - b.change).slice(0, 8).map(x => Math.abs(x.change)), 1)) * 100}%` }} />
                    </div>
                    <span className={cn("text-xs font-medium w-12 text-right", isNeg ? "text-[#8B1A1A]" : "text-gray-500")}>{isNeg ? "" : "+"}{s.change}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <StateReportTable />
    </div>
  )
}

