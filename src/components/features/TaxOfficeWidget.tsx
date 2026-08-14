import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Chart from 'react-apexcharts'
import type { ApexOptions } from 'apexcharts'
import { TAX_OFFICES, formatCurrency } from '../../constants/data'
import type { TaxOfficeStats } from '../../constants/data'
import { Card, CardHeader } from '../ui/card'
import { Button } from '../ui/button'
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '../ui/select'

const PERIOD_OPTIONS = ['1M', '3M', '6M', 'YTD', '1Y', 'Full Year', 'All'] as const
export type PeriodOption = (typeof PERIOD_OPTIONS)[number]
const TIME_LEVELS = ['Month', 'Quarter', 'Year'] as const
export type TimeLevel = (typeof TIME_LEVELS)[number]

const MONTH_LABEL_TO_INDEX: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
}

type ScaleMode = 'linear' | 'percent'

// ─── Zoom constraints ──────────────────────────────────────────────────────
const MIN_VISIBLE_POINTS = 3
const MAX_VISIBLE_POINTS = 60
const ZOOM_EASING_MS = 200

function fmtYAxis(v: number, scale: ScaleMode, ref?: number): string {
  if (scale === 'percent' && ref && ref > 0) return `${((v / ref - 1) * 100).toFixed(1)}%`
  if (v >= 1_000_000_000) return `₦${(v / 1_000_000_000).toFixed(1)}b`
  if (v >= 1_000_000) return `₦${(v / 1_000_000).toFixed(1)}m`
  if (v >= 1_000) return `₦${(v / 1_000).toFixed(0)}k`
  return `₦${v.toFixed(0)}`
}

function formatApexValue(value: number, isPercent: boolean) {
  if (isPercent) return `${value.toFixed(0)}%`
  return formatCurrency(value)
}

function OfficeApexChart({ officeData, chartType, chartData, scaleMode, showLegend }: {
  officeData: TaxOfficeStats
  chartType: 'bar' | 'line' | 'area'
  chartData: TaxOfficeStats['monthlyData']
  scaleMode: ScaleMode
  showLegend?: boolean
}) {
  const categories = useMemo(() => chartData.map(item => item.month), [chartData])

  const isPercent = scaleMode === 'percent'
  const collectedData = useMemo(() => chartData.map(item => item.collected), [chartData])
  const targetData = useMemo(() => chartData.map(item => item.target), [chartData])
  const maxValue = useMemo(() => Math.max(...collectedData, ...targetData, 1), [collectedData, targetData])

  const series = useMemo(() => [
    { name: 'Collected', data: collectedData.map(value => isPercent ? Number(((value / maxValue) * 100).toFixed(1)) : value) },
    { name: 'Target', data: targetData.map(value => isPercent ? Number(((value / maxValue) * 100).toFixed(1)) : value) },
  ], [collectedData, targetData, isPercent, maxValue])

  const options = useMemo<ApexOptions>(() => ({
    chart: {
      type: chartType,
      height: 500,
      toolbar: { show: false },
      zoom: { enabled: true },
    },
    colors: ['#dc2626', '#2563eb'],
    dataLabels: { enabled: false },
    stroke: {
      curve: 'smooth',
      width: chartType === 'bar' ? 1 : 2,
    },
    xaxis: {
      type: 'category',
      categories,
      labels: { rotate: -45 },
    },
    yaxis: {
      logarithmic: false,
      labels: {
        formatter: (value) => formatApexValue(Number(value), isPercent),
      },
      title: { text: isPercent ? 'Percent' : 'Amount' },
    },
    tooltip: {
      shared: true,
      intersect: false,
      x: { show: true },
      y: {
        formatter: (value) => formatApexValue(Number(value), isPercent),
      },
      custom: ({ dataPointIndex }) => {
        const item = chartData[dataPointIndex]
        if (!item) return ''
        const status = item.collected < item.target ? 'Below target' : item.collected === item.target ? 'Hit target' : 'Passed target'
        const statusColor = item.collected < item.target ? '#dc2626' : item.collected === item.target ? '#2563eb' : '#16a34a'
        return `
          <div class="bg-white text-sm text-gray-800 border border-gray-200 rounded-xl shadow-lg p-3">
            <div class="font-semibold mb-2">${item.month}</div>
            <div class="flex justify-between gap-4 text-xs text-gray-500 mb-1"><span>Collected</span><span>${formatCurrency(item.collected)}</span></div>
            <div class="flex justify-between gap-4 text-xs text-gray-500 mb-2"><span>Target</span><span>${formatCurrency(item.target)}</span></div>
            <div class="text-xs font-semibold" style="color: ${statusColor};">${status}</div>
          </div>
        `
      },
    },
    legend: { show: !!showLegend, position: 'top' },
    markers: { size: 4 },
    grid: { borderColor: '#e5e7eb' },
  }), [chartType, categories, scaleMode, isPercent, maxValue])

  return <Chart options={options} series={series} type={chartType} height={500} />
}

// ─── Main Widget ─────────────────────────────────────────────────────────────

type ChartType = 'bar' | 'line' | 'area'

type TaxOfficeWidgetProps = {
  initialOfficeId?: string
  hideOfficeSelector?: boolean
  hideLegend?: boolean
  hideScale?: boolean
  hidePeriod?: boolean
  hideZoom?: boolean
}

export default function TaxOfficeWidget({ initialOfficeId, hideOfficeSelector, hideLegend, hideScale, hidePeriod, hideZoom }: TaxOfficeWidgetProps) {
  const navigate = useNavigate()
  const detailTopRef = useRef<HTMLDivElement>(null)
  const yAxisRef = useRef<HTMLDivElement | null>(null)
  const [selected, setSelected] = useState<TaxOfficeStats>(() => {
    return TAX_OFFICES.find(o => o.id === initialOfficeId) ?? TAX_OFFICES[0]
  })
  const [chartType, setChartType] = useState<ChartType>('area')
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodOption>('YTD')
  const [timeLevel, setTimeLevel] = useState<TimeLevel>('Month')
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date('2026-07-01'))
  const [scaleMode, setScaleMode] = useState<ScaleMode>('linear')
  const [yScale, setYScale] = useState(1)
  const [visibleRange, setVisibleRange] = useState<[number, number]>([0, 0])
  const [isPanning, setIsPanning] = useState(false)
  const [zoomActive, setZoomActive] = useState(false)
  const [touchStart, setTouchStart] = useState<{ x: number; y: number; dist: number } | null>(null)
  const dragStartXRef = useRef<number | null>(null)
  const dragStartRangeRef = useRef<[number, number]>([0, 0])
  const zoomTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (initialOfficeId) {
      const office = TAX_OFFICES.find(o => o.id === initialOfficeId)
      if (office) setSelected(office)
    }
  }, [initialOfficeId])

  function handleSelectOffice(office: TaxOfficeStats) {
    setSelected(office)
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      detailTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const isGain = selected.ytdGrowth >= 0
  const achieveColor = selected.achievedPercent >= 60 ? '#16a34a' : selected.achievedPercent >= 40 ? '#f59e0b' : '#8B1A1A'

  const clampDateToMonth = useCallback((date: Date) => {
    const next = new Date(date)
    next.setDate(1)
    return next
  }, [])

  const selectedAnchorDate = useMemo(() => clampDateToMonth(selectedDate), [selectedDate, clampDateToMonth])

  const parseMonthKey = useCallback((value: string) => {
    const parts = value.split(' ')
    const ml = parts[0]
    const yl = parts[1]
    return { monthIndex: MONTH_LABEL_TO_INDEX[ml], year: Number(yl) }
  }, [])

  // ── Filter by period ──
  const anchoredMonthlyData = useMemo(() => {
    const source = selected.monthlyData
    const ay = selectedAnchorDate.getFullYear()
    const am = selectedAnchorDate.getMonth()
    const ps = source.map(i => { const { monthIndex, year } = parseMonthKey(i.month); return { ...i, year, monthIndex } }).sort((a, b) => a.year - b.year || a.monthIndex - b.monthIndex)
    const fr = { startYear: ps[0]?.year ?? ay, startMonth: ps[0]?.monthIndex ?? 0, endYear: ps[ps.length - 1]?.year ?? ay, endMonth: ps[ps.length - 1]?.monthIndex ?? am }
    const pr: { startYear: number; startMonth: number; endYear: number; endMonth: number } = (() => {
      switch (selectedPeriod) {
        case '1M': return { startYear: ay, startMonth: am, endYear: ay, endMonth: am }
        case '3M': { const s = new Date(ay, am - 2, 1); return { startYear: s.getFullYear(), startMonth: s.getMonth(), endYear: ay, endMonth: am } }
        case '6M': { const s = new Date(ay, am - 5, 1); return { startYear: s.getFullYear(), startMonth: s.getMonth(), endYear: ay, endMonth: am } }
        case 'YTD': return { startYear: ay, startMonth: 0, endYear: ay, endMonth: am }
        case '1Y': { const s = new Date(ay - 1, am, 1); return { startYear: s.getFullYear(), startMonth: s.getMonth(), endYear: ay, endMonth: am } }
        case 'Full Year': return { startYear: ay, startMonth: 0, endYear: ay, endMonth: 11 }
        case 'All': return fr
      }
    })()
    return ps.filter(i => {
      if (i.year < pr.startYear || i.year > pr.endYear) return false
      if (i.year === pr.startYear && i.monthIndex < pr.startMonth) return false
      if (i.year === pr.endYear && i.monthIndex > pr.endMonth) return false
      return true
    }).map(({ year, monthIndex, ...i }) => i)
  }, [selected.monthlyData, selectedPeriod, selectedAnchorDate, parseMonthKey])

  // ── Aggregate by time level ──
  const chartSeriesData = useMemo(() => {
    if (timeLevel === 'Month') return anchoredMonthlyData
    if (timeLevel === 'Quarter') {
      const qm = new Map<string, { month: string; collected: number; target: number }>()
      anchoredMonthlyData.forEach(i => {
        const { monthIndex, year } = parseMonthKey(i.month)
        const ql = `${year} Q${Math.floor(monthIndex / 3) + 1}`
        const ex = qm.get(ql)
        if (ex) { ex.collected += i.collected; ex.target += i.target } else qm.set(ql, { month: ql, collected: i.collected, target: i.target })
      })
      return Array.from(qm.values())
    }
    const tc = anchoredMonthlyData.reduce((s, i) => s + i.collected, 0)
    const tt = anchoredMonthlyData.reduce((s, i) => s + i.target, 0)
    return [{ month: String(selectedAnchorDate.getFullYear()), collected: tc, target: tt }]
  }, [anchoredMonthlyData, selectedAnchorDate, timeLevel, parseMonthKey])

  // Initialize visible range
  useEffect(() => {
    const len = chartSeriesData.length
    if (len === 0) return
    const ws = Math.min(10, len)
    setVisibleRange([Math.max(0, len - ws), len - 1])
  }, [chartSeriesData])

  const chartData = useMemo(() => {
    const [s, e] = visibleRange
    return chartSeriesData.slice(s, e + 1)
  }, [chartSeriesData, visibleRange])

  // ── Flash zoom active indicator ──
  const flashZoomActive = useCallback(() => {
    setZoomActive(true)
    if (zoomTimerRef.current) clearTimeout(zoomTimerRef.current)
    zoomTimerRef.current = setTimeout(() => setZoomActive(false), 600)
  }, [])

  // ── Pan handlers ──
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (e.button !== 0) return
    e.preventDefault()
    setIsPanning(true)
    dragStartXRef.current = e.clientX
    dragStartRangeRef.current = visibleRange
  }, [visibleRange])

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isPanning || dragStartXRef.current === null) return
    e.preventDefault()
    const dx = e.clientX - dragStartXRef.current
    const ws = visibleRange[1] - visibleRange[0] + 1
    const len = chartSeriesData.length
    const ppi = 100
    const di = Math.round(-dx / ppi)
    const ns = Math.min(Math.max(dragStartRangeRef.current[0] + di, 0), Math.max(0, len - ws))
    setVisibleRange([ns, ns + ws - 1])
  }, [isPanning, visibleRange, chartSeriesData.length])

  const handlePointerUp = useCallback(() => {
    setIsPanning(false)
    dragStartXRef.current = null
  }, [])

  // ── Wheel zoom (horizontal, centered on cursor) ──
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    const [start, end] = visibleRange
    const len = chartSeriesData.length
    const ws = end - start + 1

    // Determine zoom direction
    if (e.deltaY < 0) {
      // Zoom in
      const ns = Math.max(MIN_VISIBLE_POINTS, ws - 1)
      const center = start + Math.floor(ws / 2)
      const nxtStart = Math.min(Math.max(center - Math.floor(ns / 2), 0), Math.max(0, len - ns))
      setVisibleRange([nxtStart, nxtStart + ns - 1])
    } else {
      // Zoom out
      const ns = Math.min(MAX_VISIBLE_POINTS, ws + 1)
      const center = start + Math.floor(ws / 2)
      const nxtStart = Math.min(Math.max(center - Math.floor(ns / 2), 0), Math.max(0, len - ns))
      setVisibleRange([nxtStart, nxtStart + ns - 1])
    }
    flashZoomActive()
  }, [visibleRange, chartSeriesData.length, flashZoomActive])

  const zoomIn = useCallback(() => {
    const [start, end] = visibleRange
    const len = chartSeriesData.length
    const ws = end - start + 1
    const ns = Math.max(MIN_VISIBLE_POINTS, ws - 1)
    const center = start + Math.floor(ws / 2)
    const nxtStart = Math.min(Math.max(center - Math.floor(ns / 2), 0), Math.max(0, len - ns))
    setVisibleRange([nxtStart, nxtStart + ns - 1])
    flashZoomActive()
  }, [visibleRange, chartSeriesData.length, flashZoomActive])

  const zoomOut = useCallback(() => {
    const [start, end] = visibleRange
    const len = chartSeriesData.length
    const ws = end - start + 1
    const ns = Math.min(MAX_VISIBLE_POINTS, ws + 1)
    const center = start + Math.floor(ws / 2)
    const nxtStart = Math.min(Math.max(center - Math.floor(ns / 2), 0), Math.max(0, len - ns))
    setVisibleRange([nxtStart, nxtStart + ns - 1])
    flashZoomActive()
  }, [visibleRange, chartSeriesData.length, flashZoomActive])

  const resetZoom = useCallback(() => {
    const len = chartSeriesData.length
    const ws = Math.min(10, len)
    setVisibleRange([Math.max(0, len - ws), len - 1])
    setYScale(1)
    setScaleMode('linear')
    flashZoomActive()
  }, [chartSeriesData.length, flashZoomActive])

  // ── Double-click Y-axis → auto scale ──
  const handleDoubleClickYAxis = useCallback(() => {
    setYScale(1)
    flashZoomActive()
  }, [flashZoomActive])

  // ── Touch support ──
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      const dist = Math.sqrt(dx * dx + dy * dy)
      setTouchStart({ x: (e.touches[0].clientX + e.touches[1].clientX) / 2, y: (e.touches[0].clientY + e.touches[1].clientY) / 2, dist })
    }
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2 && touchStart) {
      e.preventDefault()
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      const dist = Math.sqrt(dx * dx + dy * dy)
      const scale = dist / touchStart.dist
      if (scale > 1.05) zoomIn()
      else if (scale < 0.95) zoomOut()
    }
  }, [touchStart, zoomIn, zoomOut])

  const handleTouchEnd = useCallback(() => setTouchStart(null), [])

  // ── Range label ──
  const selectedRangeLabel = useMemo(() => {
    const year = selectedAnchorDate.getFullYear()
    const month = selectedAnchorDate.toLocaleString('en-US', { month: 'short' })
    if (selectedPeriod === '1M') return selectedAnchorDate.toLocaleString('en-US', { month: 'short', year: 'numeric' })
    if (selectedPeriod === 'YTD') return `Jan ${year} – ${month} ${year}`
    if (selectedPeriod === 'Full Year') return `Jan ${year} – Dec ${year}`
    if (selectedPeriod === 'All') return `Jan 2022 – Jul 2026`
    if (selectedPeriod === '1Y') { const py = year - 1; const pm = selectedAnchorDate.toLocaleString('en-US', { month: 'short' }); return `${pm} ${py} – ${month} ${year}` }
    const sd = new Date(selectedAnchorDate)
    const off = selectedPeriod === '3M' ? 2 : 5
    sd.setMonth(sd.getMonth() - off)
    const sm = sd.toLocaleString('en-US', { month: 'short' }); const sy = sd.getFullYear()
    if (sy === year) return `${sm} – ${month} ${year}`
    return `${sm} ${sy} – ${month} ${year}`
  }, [selectedAnchorDate, selectedPeriod])

  const changeAnchorDate = useCallback((offset: number) => {
    setSelectedDate(prev => {
      const next = new Date(prev)
      if (timeLevel === 'Quarter') next.setMonth(prev.getMonth() + offset * 3)
      else if (timeLevel === 'Year') next.setFullYear(prev.getFullYear() + offset)
      else next.setMonth(prev.getMonth() + offset)
      return next
    })
  }, [timeLevel])


  const xAxisFormatter = useCallback((value: string) => {
    if (timeLevel === 'Month') {
      const p = value.split(' ')
      if (p.length === 2) return `${p[0]} ${p[1].slice(-2)}`
      return value.slice(0, 3)
    }
    return value
  }, [timeLevel])

  const visibleCount = visibleRange[1] - visibleRange[0] + 1
  const canZoomIn = visibleCount > MIN_VISIBLE_POINTS
  const canZoomOut = visibleCount < Math.min(MAX_VISIBLE_POINTS, chartSeriesData.length)
  const yAtMin = yScale <= 0.3
  const yAtMax = yScale >= 5

  return (
    <Card className="overflow-hidden flex flex-col border-none" style={{ minHeight: 540 }}>
      <CardHeader className="flex items-center justify-center p-4 border-b border-gray-100">
        <div className="text-center">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Tax Office Intelligence</p>
        </div>
      </CardHeader>

      <div className="relative flex flex-col lg:flex-row flex-1 min-h-0"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div ref={detailTopRef} data-lenis-prevent className="flex-1 flex flex-col min-w-0 p-4 gap-3 overflow-y-auto">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <button onClick={() => navigate(`/office/${selected.id}`)} className="text-2xl font-semibold text-gray-900 hover:text-[#8B1A1A] transition-colors text-left group flex items-center gap-1">
                  {selected.fullName}
                  <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{selected.state}</span>
              </div>
              {!hideOfficeSelector && (
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <div className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 shadow-sm">
                    {selected.fullName}
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3 mt-1 flex-wrap">
                <span className="text-2xl font-semibold text-gray-900">₦{formatCurrency(selected.collected)}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${isGain ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>{isGain ? '+' : ''}{selected.ytdGrowth.toFixed(1)}% YTD</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-0.5">Target: ₦{formatCurrency(selected.target)} &nbsp;·&nbsp; Achievement: <span style={{ color: achieveColor, fontWeight: 700 }}>{selected.achievedPercent}%</span></p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-3xl border border-gray-200 bg-white/90 p-1 shadow-sm shadow-gray-200/50 backdrop-blur-sm transition-all duration-300 ease-out">
              {(['bar', 'line', 'area'] as ChartType[]).map(t => (
                <button key={t} onClick={() => setChartType(t)} className={`min-w-[82px] rounded-2xl px-4 py-2 text-sm font-semibold transition-all duration-300 ease-out ${chartType === t ? 'bg-[#8B1A1A] text-white shadow-sm shadow-[#8B1A1A]/10' : 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}>{t}</button>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mr-1">Period:</span>
            {PERIOD_OPTIONS.map(f => (
              <button key={f} onClick={() => setSelectedPeriod(f)} className={`rounded-2xl px-3 py-2 text-xs font-semibold transition-all duration-300 ease-out ${selectedPeriod === f ? 'bg-[#8B1A1A] text-white shadow-sm shadow-[#8B1A1A]/10' : 'bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}>{f}</button>
            ))}
            <div className="w-full sm:w-1/2 max-w-[240px] rounded-2xl border border-gray-200 bg-white p-1 shadow-sm">
              <div className="flex items-center gap-1">
                {TIME_LEVELS.map(level => (
                  <button
                    key={level}
                    onClick={() => setTimeLevel(level)}
                    className={`flex-1 rounded-xl px-2 py-2 text-xs font-semibold transition-all duration-300 ease-out ${timeLevel === level ? 'bg-[#8B1A1A] text-white shadow-sm shadow-[#8B1A1A]/10' : 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {(!hideScale || !hidePeriod || !hideZoom) && (
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between flex-wrap gap-2">
            {!hideScale && (
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Scale:</span>
              <div className="flex rounded-lg border border-gray-200 overflow-hidden">
                {(['linear', 'percent'] as ScaleMode[]).map(m => (
                  <button key={m} onClick={() => setScaleMode(m)} className={`px-2.5 py-1 text-[10px] font-semibold transition-colors ${scaleMode === m ? 'bg-[#8B1A1A] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                    {m === 'linear' ? 'Lin' : '%'}
                  </button>
                ))}
              </div>
            </div>
            )}
            {!hidePeriod && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Period:</span>
              <span className="rounded-2xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700">{selectedAnchorDate.toLocaleString('en-US', { month: 'short', year: 'numeric' })}</span>
              <Button variant="outline" size="sm" className="rounded-2xl border-gray-200 bg-white text-gray-700" onClick={() => changeAnchorDate(-1)}>Prev</Button>
              <Button variant="outline" size="sm" className="rounded-2xl border-gray-200 bg-white text-gray-700" onClick={() => setSelectedDate(new Date('2026-07-01'))}>Today</Button>
              <Button variant="outline" size="sm" className="rounded-2xl border-gray-200 bg-white text-gray-700" onClick={() => changeAnchorDate(1)}>Next</Button>
            </div>
            )}
            {!hideZoom && (
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Zoom:</span>
              <Button className={`h-7 w-7 rounded-full border ${canZoomOut ? 'border-gray-200 text-[#8B1A1A]' : 'border-gray-100 text-gray-300 cursor-not-allowed'} bg-white p-0 text-sm font-semibold hover:bg-gray-50 transition-all`} onClick={zoomOut} disabled={!canZoomOut}>−</Button>
              <Button className={`h-7 w-7 rounded-full border ${canZoomIn ? 'border-gray-200 text-[#8B1A1A]' : 'border-gray-100 text-gray-300 cursor-not-allowed'} bg-white p-0 text-sm font-semibold hover:bg-gray-50 transition-all`} onClick={zoomIn} disabled={!canZoomIn}>+</Button>
              <Button className="h-7 px-3 rounded-full border border-gray-200 bg-white text-[10px] font-semibold text-[#8B1A1A] hover:bg-gray-50 transition-all" onClick={resetZoom}>Auto</Button>
            </div>
            )}
          </div>
          )}
          
          {/* Range + zoom info */}
          <div className="flex items-center justify-between text-xs text-gray-500 font-medium px-1">
            <span>Showing: <span className="text-gray-700 font-semibold">{selectedRangeLabel}</span> · {chartData.length} of {chartSeriesData.length} pts</span>

          </div>

          {/* Chart */}
          <div className="flex-1 overflow-hidden" style={{ minHeight: 200 }}>
            <OfficeApexChart
              officeData={selected}
              chartType={chartType}
              chartData={chartData}
              scaleMode={scaleMode}
              showLegend={!hideLegend}
            />
          </div>

          {!hideOfficeSelector && (
            <div className="mt-4 w-full sm:w-auto mx-auto">
              <Button className="rounded-2xl bg-[#8B1A1A] text-white border-none shadow-sm shadow-[#8B1A1A]/20 hover:bg-[#6b1313] px-4" onClick={() => navigate(`/office/${selected.id}`)}>
                <svg className="w-3.5 h-3.5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                View Details
              </Button>
            </div>
          )}

          {/* Y-axis drag hint */}
          <div className="flex items-center gap-3 text-[10px] text-gray-400">
            <span>↕ Drag Y-axis to stretch/compress</span>
            <span>·</span>
            <span>Double-click Y-axis for Auto Scale</span>
            <span>·</span>
            <span>{yScale !== 1 ? `Y-scale: ${yScale.toFixed(1)}x` : 'Y-scale: 1x'}</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-xs border-t border-gray-100 pt-3">
            {[
              { label: 'Collected', value: `₦${formatCurrency(selected.collected)}` },
              { label: 'Outstanding', value: `₦${formatCurrency(Math.abs(selected.target - selected.collected))}`, color: 'text-[#8B1A1A]' },
              { label: 'Top Tax Type', value: selected.topTaxType },
              { label: 'YTD Growth', value: `${selected.ytdGrowth >= 0 ? '+' : ''}${selected.ytdGrowth.toFixed(1)}%`, color: isGain ? 'text-green-600' : 'text-red-500' },
              { label: 'Filing Rate', value: `${Math.round((selected.filedCount / selected.taxpayerCount) * 100)}%` },
              { label: 'Risk Level', value: selected.riskScore >= 60 ? 'High' : selected.riskScore >= 40 ? 'Medium' : 'Low', color: selected.riskScore >= 60 ? 'text-red-500' : selected.riskScore >= 40 ? 'text-amber-500' : 'text-green-600' },
            ].map(s => (
              <div key={s.label} className="flex justify-between items-center py-0.5">
                <span className="text-gray-400 text-[10px]">{s.label}</span>
                <span className={`font-semibold text-[11px] ${s.color ?? 'text-gray-800'}`}>{s.value}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </Card>
  )
}