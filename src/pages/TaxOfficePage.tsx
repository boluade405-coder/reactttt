import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { BarChart3, Target, AlertTriangle, PieChart } from 'lucide-react'
import type { Taxpayer } from '../types'
import { TAX_OFFICES, TAXPAYERS, formatCurrency, formatLargeNumber, TAX_OFFICE_BRANCHES } from '../constants/data'
import type { TaxOfficeStats } from '../constants/data'
import Sparkline from '../components/ui/sparkline'
import TaxOfficeWidget from '../components/features/TaxOfficeWidget'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import IAChatInput from '../components/ui/IAChatInput'
import { useLoading } from '../hooks/useLoading'

// ─── Animated number counter ───────────────────────────────────────────────
function AnimatedNumber({ target, prefix = '', suffix = '', decimals = 0, duration = 900 }: {
  target: number; prefix?: string; suffix?: string; decimals?: number; duration?: number
}) {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start = Math.min(start + step, target)
      setCurrent(start)
      if (start >= target) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])
  return <>{prefix}{current.toFixed(decimals)}{suffix}</>
}

// ─── Monthly chart (large) ─────────────────────────────────────────────────
function LargeMonthlyChart({ office, chartType }: { office: TaxOfficeStats; chartType: 'bar' | 'line' | 'area' }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dims, setDims] = useState({ width: 700, height: 260 })
  const [tooltip, setTooltip] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(false)
    const t = setTimeout(() => setMounted(true), 120)
    return () => clearTimeout(t)
  }, [office.id, chartType])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(entries => {
      const e = entries[0]
      if (e) {
        const w = Math.max(320, Math.floor(e.contentRect.width))
        setDims({ width: w, height: Math.max(220, Math.min(300, Math.floor(w * 0.35))) })
      }
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const data = office.monthlyData
  const W = dims.width, H = dims.height
  const PL = 58, PR = 24, PT = 16, PB = 36
  const cW = W - PL - PR
  const cH = H - PT - PB

  const maxVal = Math.max(...data.map(d => Math.max(d.collected, d.target)), 10)
  const slot = cW / data.length
  const toX = (i: number) => PL + i * slot + slot / 2
  const toY = (v: number) => PT + cH - (v / maxVal) * cH

  const active = data.filter(d => d.collected > 0)
  const fi = data.findIndex(d => d.collected > 0)
  const li = data.reduce((a, _, i) => data[i].collected > 0 ? i : a, -1)
  const linePts = active.map(d => `${toX(data.indexOf(d))},${toY(d.collected)}`).join(' ')
  const areaPath = active.length > 1
    ? `M ${active.map(d => `${toX(data.indexOf(d))},${toY(d.collected)}`).join(' L ')} L ${toX(li)},${PT + cH} L ${toX(fi)},${PT + cH} Z`
    : ''

  const barGap = Math.max(3, slot * 0.18)
  const barW = slot - barGap * 2

  const isGain = office.ytdGrowth >= 0
  const lineColor = isGain ? '#16a34a' : '#8B1A1A'

  function fmt(v: number) {
    if (v >= 1000) return `${(v / 1000).toFixed(0)}b`
    return `${v.toFixed(0)}m`
  }

  return (
    <div ref={containerRef} className="w-full" style={{ minHeight: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: H }} onMouseLeave={() => setTooltip(null)}>
        {/* Grid */}
        {[0, 0.25, 0.5, 0.75, 1].map(f => {
          const y = PT + cH * (1 - f)
          return (
            <g key={f}>
              <line x1={PL} x2={W - PR} y1={y} y2={y} stroke={f === 0 ? '#e2e8f0' : '#f1f5f9'} strokeWidth={f === 0 ? 1.5 : 1} strokeDasharray={f === 0 ? 'none' : '4,4'} />
              <text x={PL - 6} y={y + 4} textAnchor="end" fontSize="10" fill="#94a3b8" fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">{fmt(maxVal * f)}</text>
            </g>
          )
        })}

        {/* Target dashed line */}
        {data[0] && (
          <>
            <line x1={PL} x2={W - PR} y1={toY(data[0].target)} y2={toY(data[0].target)} stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="6,4" />
            <text x={W - PR + 4} y={toY(data[0].target) + 4} fontSize="9" fill="#94a3b8" fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">Target</text>
          </>
        )}

        {/* Bars */}
        {chartType === 'bar' && data.map((d, i) => {
          const bH = d.collected > 0 ? (d.collected / maxVal) * cH : 0
          const bX = PL + i * slot + barGap
          const isHov = tooltip === i
          return (
            <g key={i}>
              <rect x={bX} y={PT} width={barW} height={cH} fill={isHov ? '#fafafa' : 'transparent'} rx={4} onMouseEnter={() => setTooltip(i)} className="cursor-pointer" />
              <rect
                x={bX}
                y={mounted && d.collected > 0 ? PT + cH - bH : PT + cH}
                width={barW}
                height={mounted && d.collected > 0 ? bH : 0}
                rx={4}
                fill={d.collected === 0 ? '#f1f5f9' : (isHov ? '#6b1313' : '#8B1A1A')}
                style={{ transition: mounted ? 'y 0.65s cubic-bezier(0.4,0,0.2,1), height 0.65s cubic-bezier(0.4,0,0.2,1)' : 'none' }}
                onMouseEnter={() => setTooltip(i)} className="cursor-pointer"
              />
            </g>
          )
        })}

        {/* Line / Area */}
        {chartType !== 'bar' && (
          <>
            {data.map((_, i) => (
              <rect key={i} x={PL + i * slot} y={PT} width={slot} height={cH} fill="transparent" onMouseEnter={() => setTooltip(i)} className="cursor-crosshair" />
            ))}
            {chartType === 'area' && areaPath && (
              <path d={areaPath} fill={lineColor} fillOpacity={mounted ? 0.1 : 0} style={{ transition: 'fill-opacity 0.4s ease' }} />
            )}
            {linePts && (
              <polyline points={linePts} fill="none" stroke={lineColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            )}
            {active.map(d => {
              const idx = data.indexOf(d)
              return <circle key={idx} cx={toX(idx)} cy={toY(d.collected)} r={tooltip === idx ? 5 : 3.5} fill="white" stroke={lineColor} strokeWidth="2" style={{ transition: 'r 0.15s ease' }} />
            })}
            {tooltip !== null && data[tooltip]?.collected > 0 && (
              <line x1={toX(tooltip)} x2={toX(tooltip)} y1={PT} y2={PT + cH} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4,3" />
            )}
          </>
        )}

        {/* Month labels */}
        {data.map((d, i) => (
          <text key={i} x={toX(i)} y={H - 8} textAnchor="middle" fontSize="10" fill={tooltip === i ? '#8B1A1A' : '#94a3b8'} fontWeight={tooltip === i ? '700' : '500'} fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">{d.month}</text>
        ))}

        {/* Tooltip */}
        {tooltip !== null && data[tooltip] && (() => {
          const d = data[tooltip]
          const cx = toX(tooltip)
          const isLeft = tooltip > data.length * 0.65
          const tx = isLeft ? cx - 78 : cx - 2
          const ty = Math.max(PT + 2, (d.collected > 0 ? toY(d.collected) : PT + cH / 2) - 50)
          return (
            <g>
              <rect x={tx} y={ty} width={76} height={46} rx={6} fill="white" stroke="#e2e8f0" strokeWidth="1" filter="drop-shadow(0 2px 8px rgba(0,0,0,0.08))" />
              <text x={tx + 38} y={ty + 14} textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827" fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">{d.month} 2026</text>
              <text x={tx + 38} y={ty + 28} textAnchor="middle" fontSize="11" fill={d.collected > 0 ? '#8B1A1A' : '#9ca3af'} fontWeight="700" fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">
                {d.collected > 0 ? `₦${d.collected.toFixed(1)}m` : '—'}
              </text>
              <text x={tx + 38} y={ty + 40} textAnchor="middle" fontSize="9" fill="#94a3b8" fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">
                T: ₦{d.target.toFixed(1)}m
              </text>
            </g>
          )
        })()}
      </svg>
      <div className="flex items-center gap-5 mt-1 px-1">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#8B1A1A] inline-block" />
          <span className="text-xs text-gray-500">Collected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg width="16" height="8"><line x1="0" y1="4" x2="16" y2="4" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4,3" /></svg>
          <span className="text-xs text-gray-500">Monthly Target</span>
        </div>
      </div>
    </div>
  )
}

// ─── Risk Score Gauge ──────────────────────────────────────────────────────
function RiskGauge({ score }: { score: number }) {
  const [animated, setAnimated] = useState(false)
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 300); return () => clearTimeout(t) }, [])

  const radius = 54
  const stroke = 10
  const circumference = Math.PI * radius // half circle
  const dashOffset = animated ? circumference * (1 - score / 100) : circumference
  const color = score >= 60 ? '#dc2626' : score >= 40 ? '#f59e0b' : '#16a34a'
  const label = score >= 60 ? 'HIGH RISK' : score >= 40 ? 'MEDIUM' : 'LOW RISK'

  const cx = 70, cy = 70
  const startAngle = Math.PI
  const arcX1 = cx + radius * Math.cos(startAngle)
  const arcY1 = cy + radius * Math.sin(startAngle)
  const arcX2 = cx + radius * Math.cos(0)
  const arcY2 = cy + radius * Math.sin(0)

  return (
    <div className="flex flex-col items-center">
      <svg width={140} height={80} viewBox="0 0 140 80">
        {/* Track */}
        <path
          d={`M ${arcX1} ${arcY1} A ${radius} ${radius} 0 0 1 ${arcX2} ${arcY2}`}
          fill="none" stroke="#f1f5f9" strokeWidth={stroke} strokeLinecap="round"
        />
        {/* Fill */}
        <path
          d={`M ${arcX1} ${arcY1} A ${radius} ${radius} 0 0 1 ${arcX2} ${arcY2}`}
          fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)', transformOrigin: 'center', transform: 'none' }}
        />
        <text x={70} y={68} textAnchor="middle" fontSize="22" fontWeight="900" fill={color} fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">{score}</text>
      </svg>
      <p className="text-[10px] font-semibold uppercase tracking-widest mt-1" style={{ color }}>{label}</p>
    </div>
  )
}

// ─── Filing Status Doughnut ────────────────────────────────────────────────
function FilingDonut({ filed, pending, overdue, total }: { filed: number; pending: number; overdue: number; total: number }) {
  const [animated, setAnimated] = useState(false)
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 400); return () => clearTimeout(t) }, [])

  const segments = [
    { value: filed, color: '#16a34a', label: 'Filed' },
    { value: pending, color: '#f59e0b', label: 'Pending' },
    { value: overdue, color: '#dc2626', label: 'Overdue' },
    { value: total - filed - pending - overdue, color: '#e2e8f0', label: 'Other' },
  ].filter(s => s.value > 0)

  const cx = 70, cy = 70, r = 52, innerR = 36
  let cumAngle = -Math.PI / 2

  const arcs = segments.map(seg => {
    const frac = seg.value / total
    const sweepAngle = frac * 2 * Math.PI * (animated ? 1 : 0)
    const start = cumAngle
    const end = cumAngle + (animated ? sweepAngle : 0)
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start)
    const x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end)
    const xi1 = cx + innerR * Math.cos(end), yi1 = cy + innerR * Math.sin(end)
    const xi2 = cx + innerR * Math.cos(start), yi2 = cy + innerR * Math.sin(start)
    const large = frac > 0.5 ? 1 : 0
    const path = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${xi1} ${yi1} A ${innerR} ${innerR} 0 ${large} 0 ${xi2} ${yi2} Z`
    cumAngle += frac * 2 * Math.PI
    return { ...seg, path, frac }
  })

  return (
    <div className="flex items-center gap-4">
      <svg width={140} height={140} style={{ transition: 'all 0.8s ease', overflow: 'visible' }}>
        {arcs.map((arc, i) => (
          <path key={i} d={arc.path} fill={arc.color} style={{ transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)' }} />
        ))}
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="22" fontWeight="900" fill="#111827" fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">{total}</text>
        <text x={cx} y={cy + 10} textAnchor="middle" fontSize="10" fill="#94a3b8" fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">Total</text>
      </svg>
      <div className="space-y-2">
        {segments.map(s => (
          <div key={s.label} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
            <span className="text-xs text-gray-600 w-16">{s.label}</span>
            <span className="text-xs font-semibold text-gray-900">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function TaxOfficePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [visible, setVisible] = useState(false)
  const [chartType, setChartType] = useState<'bar' | 'line' | 'area'>('area')
  const [taxpayerSearch, setTaxpayerSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [sortBy, setSortBy] = useState<'revenue' | 'riskScore' | 'lastFiled'>('revenue')
  const [selectedTaxpayer, setSelectedTaxpayer] = useState<Taxpayer | null>(null)
  const [filterTrigger, setFilterTrigger] = useState(0)
  const filterLoading = useLoading(220, [filterTrigger])
  const showFilterSkeleton = filterTrigger > 0 && filterLoading

  const triggerFilter = () => setFilterTrigger((value) => value + 1)

  // Resolve office or branch (branch ids are formatted as `${officeId}-${label}`)
  let office = TAX_OFFICES.find(o => o.id === id)
  let isBranch = false
  let branchParent: typeof TAX_OFFICES[0] | undefined = undefined
  if (!office && id) {
    const parts = id.split('-')
    const parentId = parts[0]
    const branches = TAX_OFFICE_BRANCHES[parentId]
    const branch = branches?.find(b => b.id === id)
    const parent = TAX_OFFICES.find(o => o.id === parentId)
    if (branch && parent) {
      isBranch = true
      branchParent = parent
      office = {
        id: branch.id,
        shortName: parent.shortName,
        fullName: branch.name,
        state: parent.state,
        target: branch.target,
        collected: branch.collected,
        achievedPercent: Math.round((branch.collected / Math.max(1, branch.target)) * 100),
        taxpayerCount: branch.taxpayerCount,
        filedCount: Math.max(0, Math.round(branch.taxpayerCount * 0.6)),
        overdueCount: Math.max(0, branch.taxpayerCount - Math.max(0, Math.round(branch.taxpayerCount * 0.6))),
        riskScore: parent.riskScore,
        topTaxType: parent.topTaxType,
        ytdGrowth: parent.ytdGrowth,
        sparkline: parent.sparkline,
        monthlyData: parent.monthlyData,
        recentActivity: parent.recentActivity.map(a => ({ ...a, event: a.event.replace(parent.fullName, branch.name) })),
      } as any
    }
  }

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  const officeTaxpayers = useMemo(() => {
    if (!office) return []
    if (isBranch) {
      return TAXPAYERS.filter(t => t.office === office.fullName)
    }

    const stateName = office.state.split(' ')[0]
    return TAXPAYERS.filter(t => t.office === office.fullName || t.office.startsWith(`${office.fullName} -`) || t.office.toLowerCase().includes(stateName.toLowerCase()))
  }, [office, isBranch])

  const filteredTaxpayers = useMemo(() =>
    officeTaxpayers
      .filter(t => {
        const matchSearch = t.name.toLowerCase().includes(taxpayerSearch.toLowerCase()) || t.tin.includes(taxpayerSearch)
        const matchStatus = statusFilter === 'All' || t.status === statusFilter
        return matchSearch && matchStatus
      })
      .sort((a, b) => {
        if (sortBy === 'revenue') return b.revenue - a.revenue
        if (sortBy === 'riskScore') return b.riskScore - a.riskScore
        return b.lastFiled.localeCompare(a.lastFiled)
      }),
    [officeTaxpayers, taxpayerSearch, statusFilter, sortBy])

  if (!office) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <p className="text-2xl font-semibold text-gray-800">Office Not Found</p>
        <button onClick={() => navigate('/revenue-analytics')} className="btn-primary">Back to Analytics</button>
      </div>
    )
  }

  const isGain = office.ytdGrowth >= 0
  const achieveColor = office.achievedPercent >= 60 ? '#16a34a' : office.achievedPercent >= 40 ? '#f59e0b' : '#8B1A1A'
  const outstandingAmt = office.target - office.collected

  const pendingCount = officeTaxpayers.filter(t => t.status === 'Pending').length
  const overdueCount = officeTaxpayers.filter(t => t.status === 'Overdue').length
  const filedCount = officeTaxpayers.filter(t => t.status === 'Filed').length

  return (
    <div className={`space-y-6 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>

      {/* ── Breadcrumb back ── */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate('/revenue-analytics')}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#8B1A1A] font-medium transition-colors group"
        >
          <svg className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Revenue Analytics
        </button>
        <svg className="w-3 h-3 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
        <span className="text-xs font-semibold text-[#8B1A1A]">{office.fullName}</span>
      </div>

      {/* ── Hero Banner ── */}
      <div
        className="nrs-card overflow-hidden bg-transparent border-none"
        style={{
          background: 'linear-gradient(135deg, #8B1A1A 0%, #6b1313 60%, #4a0e0e 100%)',
        }}
      >
        <div className="relative px-6 py-6 overflow-hidden">
          {/* Decorative blobs */}
          <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute right-16 bottom-0 w-32 h-32 rounded-full bg-white/5 pointer-events-none" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Left info */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-white/60 text-xs font-semibold uppercase tracking-widest">Tax Office Detail</span>
                <span className="text-white/40 text-xs">·</span>
                <span className="text-white/60 text-xs">{office.state}</span>
              </div>
              <h1 className="text-3xl font-semibold text-white leading-tight">{office.fullName}</h1>
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <span className="text-4xl font-semibold text-white">₦{formatCurrency(office.collected)}</span>
                <span className={`text-sm font-semibold px-2 py-0.5 rounded-full ${isGain ? 'bg-green-500/20 text-green-300' : 'bg-red-400/20 text-red-300'}`}>
                  {isGain ? '▲' : '▼'} {Math.abs(office.ytdGrowth).toFixed(1)}% YTD
                </span>
              </div>
              <p className="text-white/50 text-xs mt-1">Target: ₦{formatCurrency(office.target)} · <span style={{ color: office.achievedPercent >= 60 ? '#4ade80' : office.achievedPercent >= 40 ? '#fbbf24' : '#f87171' }}>{office.achievedPercent}% achieved</span></p>
            </div>

            {/* Right sparkline */}
            <div className="flex flex-col items-end gap-2">
              <Sparkline data={office.sparkline} color={isGain ? '#4ade80' : '#f87171'} width={140} height={56} filled />
            </div>
          </div>

          {/* Achievement bar */}
          <div className="relative mt-4">
            <div className="flex justify-between text-[10px] text-white/50 mb-1 font-semibold uppercase tracking-wider">
              <span>Achievement</span>
              <span>{office.achievedPercent}% of annual target</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${visible ? office.achievedPercent : 0}%`, background: office.achievedPercent >= 60 ? '#4ade80' : office.achievedPercent >= 40 ? '#fbbf24' : '#f87171' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── KPI Grid ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'YTD Collected', value: `₦${formatCurrency(office.collected)}`, sub: 'Year to date', icon: <BarChart3 className="w-5 h-5" />, highlight: false },
          { label: 'Annual Target', value: `₦${formatCurrency(office.target)}`, sub: 'Full year goal', icon: <Target className="w-5 h-5" />, highlight: false },
          { label: 'Outstanding', value: `₦${formatCurrency(outstandingAmt)}`, sub: 'Remaining gap', icon: <AlertTriangle className="w-5 h-5" />, highlight: true },
          { label: 'Top Tax Type', value: office.topTaxType, sub: 'Highest collection', icon: <PieChart className="w-5 h-5" />, highlight: false },
        ].map((kpi, i) => (
          <div
            key={kpi.label}
            className="relative overflow-hidden group nrs-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-center gap-2 mb-2 relative z-10">
              <span className="text-lg">{kpi.icon}</span>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">{kpi.label}</p>
            </div>
            <p className={`text-xl font-semibold leading-tight ${kpi.highlight ? 'text-[#8B1A1A]' : 'text-gray-900'} relative z-10`}>{kpi.value}</p>
            <p className="text-xs text-gray-400 mt-0.5 relative z-10">{kpi.sub}</p>
            {kpi.label === 'Top Tax Type' && (
              <button
                onClick={() => navigate(`/tax-type/${office.topTaxType}?office=${office.id}`)}
                className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition"
              >
                See more
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Office Widget — Full Width */}
      <TaxOfficeWidget initialOfficeId={office.id} hideOfficeSelector />

      {/* ── Main Content Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column — 2/3 */}
        <div className="lg:col-span-2 space-y-6">

          {/* Taxpayer Table */}
          <div className="nrs-card p-5">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <div>
                <p className="text-base font-semibold text-gray-800">Taxpayer Roster</p>
                <p className="text-xs text-gray-400 mt-0.5">{officeTaxpayers.length} registered accounts</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {/* Search */}
                <div className="relative">
                  <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                  <IAChatInput
                    value={taxpayerSearch}
                    onChange={e => { setTaxpayerSearch((e.target as HTMLInputElement).value); triggerFilter() }}
                    placeholder="Search taxpayers..."
                    inputClassName="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#8B1A1A] focus:ring-1 focus:ring-[#8B1A1A]/10 transition-all w-44"
                  />
                </div>
                {/* Status filter */}
                <div className="flex gap-1">
                  {['All', 'Filed', 'Pending', 'Overdue'].map(s => (
                    <button
                      key={s}
                      onClick={() => { setStatusFilter(s); triggerFilter() }}
                      className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg transition-all ${statusFilter === s ? 'bg-[#8B1A1A] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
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
            ) : filteredTaxpayers.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-gray-400 text-sm">No taxpayers match your filter</p>
                <p className="text-xs text-gray-300 mt-1">This demo uses shared taxpayer data</p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div data-lenis-prevent aria-label="Taxpayer roster results" className="max-h-[430px] overflow-y-auto overscroll-contain">
                  <table className="min-w-full text-xs">
                    <thead className="bg-white">
                      <tr className="sticky top-0 z-10 border-b border-gray-200 bg-white">
                        <th className="px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">Taxpayer</th>
                        <th className="px-2 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">TIN</th>
                        <th className="px-2 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-500">Segment</th>
                        <th
                          className="px-2 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-500 cursor-pointer hover:text-[#8B1A1A]"
                          onClick={() => setSortBy('revenue')}
                        >
                          Revenue {sortBy === 'revenue' && '↓'}
                        </th>
                        <th
                          className="px-2 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-500 cursor-pointer hover:text-[#8B1A1A]"
                          onClick={() => setSortBy('riskScore')}
                        >
                          Risk {sortBy === 'riskScore' && '↓'}
                        </th>
                        <th className="px-2 py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-gray-500">Status</th>
                        <th
                          className="px-3 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-500 cursor-pointer hover:text-[#8B1A1A]"
                          onClick={() => setSortBy('lastFiled')}
                        >
                          Last Filed {sortBy === 'lastFiled' && '↓'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#8B1A1A]/40">
                      {filteredTaxpayers.map(t => {
                        const statusColors = {
                          Filed: 'bg-green-100 text-green-700',
                          Pending: 'bg-amber-100 text-amber-700',
                          Overdue: 'bg-red-100 text-red-600',
                        }
                        const riskColor = t.riskScore >= 60 ? 'text-red-500' : t.riskScore >= 40 ? 'text-amber-500' : 'text-green-600'
                        return (
                          <tr
                            key={t.id}
                            className="group cursor-pointer transition-colors hover:bg-gray-50/80"
                            onClick={() => setSelectedTaxpayer(t)}
                          >
                            <td className="px-3 py-3">
                              <div className="flex items-center gap-2">
                                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[#8B1A1A] text-[10px] font-semibold text-white">{t.name[0]}</div>
                                <p className="text-[11px] font-semibold leading-tight text-gray-900">{t.name}</p>
                              </div>
                            </td>
                            <td className="px-2 py-3 font-mono text-[10px] text-gray-400">{t.tin}</td>
                            <td className="px-2 py-3"><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${t.segment === 'Medium' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-600'}`}>{t.segment}</span></td>
                            <td className="px-2 py-3 text-right text-[11px] font-semibold text-gray-800">{t.revenue > 0 ? `₦${formatCurrency(t.revenue)}` : '—'}</td>
                            <td className="px-2 py-3 text-right"><span className={`text-xs font-semibold ${riskColor}`}>{t.riskScore}</span></td>
                            <td className="px-2 py-3 text-center"><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusColors[t.status]}`}>{t.status}</span></td>
                            <td className="px-3 py-3 text-right text-[10px] text-gray-400">{t.lastFiled}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {officeTaxpayers.length === 0 && (
              <div className="py-12 text-center border-t border-gray-100">
                <p className="text-sm text-gray-500 font-medium">All taxpayers in demo are assigned to other offices</p>
                <p className="text-xs text-gray-400 mt-1">In production, this table would show {formatLargeNumber(office.taxpayerCount)} accounts for {office.fullName}</p>
              </div>
            )}
          </div>

          {/* Branch offices in the same state */}
          <div className="mt-4 nrs-card p-4">
            <p className="text-sm font-semibold text-gray-800 mb-3">Offices in {office.state}</p>
            <div className="grid grid-cols-1 gap-3">
              {(TAX_OFFICE_BRANCHES[office.id] || []).map(b => (
                <div
                  key={b.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/office/${b.id}`)}
                  onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/office/${b.id}`) }}
                  className="branch-card cursor-pointer"
                >
                  <div className="branch-info">
                    <p className="text-sm font-semibold text-gray-800">{b.name}</p>
                    <p className="text-xs text-gray-500">{b.taxpayerCount} taxpayers</p>
                  </div>
                  <div className="branch-meta text-right">
                    <p className="text-sm font-semibold text-gray-900">₦{formatCurrency(b.collected)}</p>
                    <p className="text-xs text-gray-400">Target: ₦{formatCurrency(b.target)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column — 1/3 */}
        <div className="space-y-5">

          {/* Filing Status Donut */}
          <div className="nrs-card p-5">
            <p className="text-sm font-semibold text-gray-800 mb-4">Filing Status</p>
            <FilingDonut
              filed={office.filedCount}
              pending={Math.round(office.taxpayerCount * 0.12)}
              overdue={office.overdueCount}
              total={office.taxpayerCount}
            />
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 mt-4 border-t border-gray-100 pt-4">
              {[
                { label: 'Filed', value: office.filedCount, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Overdue', value: office.overdueCount, color: 'text-red-600', bg: 'bg-red-50' },
                { label: 'Total', value: office.taxpayerCount, color: 'text-gray-800', bg: 'bg-gray-50' },
              ].map(s => (
                <div key={s.label} className={`${s.bg} rounded-xl p-2 text-center`}>
                  <p className={`text-lg font-semibold ${s.color}`}>{s.value.toLocaleString()}</p>
                  <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Matrix */}
          <div className="nrs-card p-5">
            <p className="text-sm font-semibold text-gray-800 mb-3">Compliance Risk Score</p>
            <RiskGauge score={office.riskScore} />
            <div className="mt-4 space-y-2">
              {[
                { label: 'Filing Rate', value: `${Math.round((office.filedCount / office.taxpayerCount) * 100)}%`, bar: Math.round((office.filedCount / office.taxpayerCount) * 100), color: '#16a34a' },
                { label: 'Collection Rate', value: `${office.achievedPercent}%`, bar: office.achievedPercent, color: office.achievedPercent >= 60 ? '#16a34a' : office.achievedPercent >= 40 ? '#f59e0b' : '#8B1A1A' },
                { label: 'Overdue Rate', value: `${Math.round((office.overdueCount / office.taxpayerCount) * 100)}%`, bar: Math.round((office.overdueCount / office.taxpayerCount) * 100), color: '#dc2626' },
              ].map(m => (
                <div key={m.label}>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-gray-500 font-medium">{m.label}</span>
                    <span className="font-semibold text-gray-800">{m.value}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: visible ? `${m.bar}%` : '0%', background: m.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Stats */}
          <div className="nrs-card p-5">
            <p className="text-sm font-semibold text-gray-800 mb-3">Key Metrics</p>
            <div className="space-y-2">
              {[
                { label: 'Collected', value: `₦${formatCurrency(office.collected)}` },
                { label: 'Target', value: `₦${formatCurrency(office.target)}` },
                { label: 'Outstanding', value: `₦${formatCurrency(outstandingAmt)}`, color: 'text-[#8B1A1A]' },
                { label: 'YTD Growth', value: `${office.ytdGrowth >= 0 ? '+' : ''}${office.ytdGrowth.toFixed(1)}%`, color: isGain ? 'text-green-600' : 'text-red-500' },
                { label: 'Top Tax Type', value: office.topTaxType },
                { label: 'Risk Level', value: office.riskScore >= 60 ? 'High' : office.riskScore >= 40 ? 'Medium' : 'Low', color: office.riskScore >= 60 ? 'text-red-500' : office.riskScore >= 40 ? 'text-amber-500' : 'text-green-600' },
              ].map(s => (
                <div key={s.label} className="flex justify-between items-center py-1.5 border-b border-gray-50 last:border-0">
                  <span className="text-xs text-gray-400">{s.label}</span>
                  <span className={`text-xs font-semibold ${s.color ?? 'text-gray-800'}`}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="nrs-card p-5">
            <p className="text-sm font-semibold text-gray-800 mb-3">Recent Activity</p>
            <div className="space-y-3">
              {office.recentActivity.map((a, i) => {
                const colors = { success: '#16a34a', warning: '#f59e0b', info: '#3b82f6', error: '#dc2626' }
                const bgs = { success: 'bg-green-50', warning: 'bg-amber-50', info: 'bg-blue-50', error: 'bg-red-50' }
                return (
                  <div key={i} className={`flex items-start gap-2.5 p-2.5 rounded-xl ${bgs[a.type]}`}>
                    <span className="mt-0.5 w-2 h-2 rounded-full flex-shrink-0" style={{ background: colors[a.type] }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-700 leading-snug">{a.event}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{a.date}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Taxpayer Detail Dialog */}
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
    </div>
  )
}


