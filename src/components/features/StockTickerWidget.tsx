import React, { useState, useMemo, useCallback } from 'react'
import { STOCK_TICKERS, CHART_TIME_FILTERS } from '../../constants/data'
import Sparkline from '../ui/sparkline'
import CandlestickChart, { type OHLCVBar } from './CandlestickChart'
import IAChatInput from '../ui/IAChatInput'

// ─── OHLCV data generation ──────────────────────────────────────────────────

function seedRng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }
}

function generateOHLCV(
  basePrice: number,
  bars: number,
  volatility: number,
  volumeBase: number,
  seed: number
): OHLCVBar[] {
  const rng = seedRng(seed)
  const result: OHLCVBar[] = []
  let price = basePrice * (0.85 + rng() * 0.1)

  const now = new Date(2026, 5, 30) // June 30 2026

  for (let i = 0; i < bars; i++) {
    const date = new Date(now)
    date.setDate(now.getDate() - (bars - 1 - i))
    const dateStr = date.toISOString().slice(0, 10)

    const open = price
    const change = (rng() - 0.48) * volatility * price
    const close = Math.max(open * 0.5, open + change)
    const wickUp = rng() * volatility * price * 0.5
    const wickDown = rng() * volatility * price * 0.5
    const high = Math.max(open, close) + wickUp
    const low = Math.min(open, close) - wickDown
    const volume = Math.round(volumeBase * (0.6 + rng() * 0.8))

    result.push({ date: dateStr, open, high, low, close, volume })
    price = close
  }
  return result
}

function getBarConfig(filter: string): { bars: number; vol: number; label: string } {
  switch (filter) {
    case '1D':  return { bars: 24,  vol: 0.005, label: '1D' }
    case '5D':  return { bars: 40,  vol: 0.007, label: '5D' }
    case '1M':  return { bars: 22,  vol: 0.012, label: '1M' }
    case '6M':  return { bars: 130, vol: 0.015, label: '6M' }
    case 'YTD': return { bars: 130, vol: 0.018, label: 'YTD' }
    case '1Y':  return { bars: 252, vol: 0.02,  label: '1Y' }
    case '5Y':  return { bars: 260, vol: 0.025, label: '5Y' }
    default:    return { bars: 200, vol: 0.03,  label: 'Max' }
  }
}

// ─── Chart type buttons ──────────────────────────────────────────────────────

type ChartMode = 'Candlestick' | 'Line' | 'Area' | 'Mountain' | 'Volume'
const CHART_MODES: ChartMode[] = ['Candlestick', 'Line', 'Area', 'Mountain', 'Volume']

const CHART_ICONS: Record<ChartMode, JSX.Element> = {
  Candlestick: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor">
      <rect x="3" y="5" width="2" height="6" rx="0.5"/>
      <rect x="4" y="2" width="0.5" height="2.5"/>
      <rect x="4" y="11.5" width="0.5" height="2.5"/>
      <rect x="9" y="4" width="2" height="5" rx="0.5"/>
      <rect x="10" y="1.5" width="0.5" height="2.5"/>
      <rect x="10" y="9" width="0.5" height="3"/>
    </svg>
  ),
  Line: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <polyline points="1,12 5,7 9,9 13,4"/>
    </svg>
  ),
  Area: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M1,12 L5,7 L9,9 L13,4 L13,14 L1,14 Z" strokeWidth="1.5" fill="currentColor" fillOpacity="0.3"/>
    </svg>
  ),
  Mountain: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M1,13 L5,5 L9,9 L13,3" strokeLinecap="round"/>
    </svg>
  ),
  Volume: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor">
      <rect x="1" y="8" width="2.5" height="6" rx="0.5"/>
      <rect x="5" y="5" width="2.5" height="9" rx="0.5"/>
      <rect x="9" y="3" width="2.5" height="11" rx="0.5"/>
      <rect x="13" y="6" width="2.5" height="8" rx="0.5"/>
    </svg>
  ),
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function StockTickerWidget() {
  const [selected, setSelected] = useState(STOCK_TICKERS[0])
  const [timeFilter, setTimeFilter] = useState('YTD')
  const [chartMode, setChartMode] = useState<ChartMode>('Candlestick')
  const [search, setSearch] = useState('')
  const [animKey, setAnimKey] = useState(`${STOCK_TICKERS[0].symbol}-YTD`)

  const visibleTickers = useMemo(() =>
    STOCK_TICKERS.filter(t =>
      t.symbol.toLowerCase().includes(search.toLowerCase()) ||
      t.name.toLowerCase().includes(search.toLowerCase())
    ), [search])

  const ohlcvData: OHLCVBar[] = useMemo(() => {
    const { bars, vol } = getBarConfig(timeFilter)
    const seed = selected.symbol.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
    const vol2 = selected.volume ? parseFloat(selected.volume) * 1_000_000 : 2_000_000
    return generateOHLCV(selected.price, bars, vol, vol2, seed + timeFilter.charCodeAt(0))
  }, [selected, timeFilter])

  // Derived stats from last bar vs first bar
  const firstBar = ohlcvData[0]
  const lastBar = ohlcvData[ohlcvData.length - 1]
  const priceChange = lastBar.close - firstBar.open
  const pctChange = firstBar.open > 0 ? (priceChange / firstBar.open) * 100 : 0
  const isGain = priceChange >= 0

  const handleSelectTicker = useCallback((ticker: typeof STOCK_TICKERS[0]) => {
    setSelected(ticker)
    setAnimKey(`${ticker.symbol}-${timeFilter}-${Date.now()}`)
  }, [timeFilter])

  const handleTimeFilter = useCallback((f: string) => {
    setTimeFilter(f)
    setAnimKey(`${selected.symbol}-${f}-${Date.now()}`)
  }, [selected])

  return (
    <div className="nrs-card overflow-hidden flex flex-col" style={{ minHeight: 480 }}>

      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Market Watch</p>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">NSE Live Tickers</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block"/>
            LIVE
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-1 min-h-0">

        {/* ── Left: Ticker List ── */}
        <div className="lg:w-52 flex-shrink-0 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col">
          <div className="px-3 py-2 border-b border-gray-50">
            <div className="relative">
              <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
                <IAChatInput
                  value={search}
                  onChange={e => setSearch((e.target as HTMLInputElement).value)}
                  placeholder="Search..."
                  inputClassName="w-full pl-7 pr-2 py-1.5 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#8B1A1A] focus:ring-1 focus:ring-[#8B1A1A]/10 transition-all"
                />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
            {visibleTickers.map(ticker => {
              const gain = ticker.change >= 0
              const isSel = selected.symbol === ticker.symbol
              return (
                <button
                  key={ticker.symbol}
                  onClick={() => handleSelectTicker(ticker)}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 text-left transition-colors
                    ${isSel ? 'bg-red-50/70 border-l-2 border-[#8B1A1A]' : 'hover:bg-gray-50 border-l-2 border-transparent'}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-900 truncate">{ticker.symbol}</p>
                    <p className="text-[9px] text-gray-400 truncate leading-tight">{ticker.name}</p>
                  </div>
                  <Sparkline
                    data={ticker.sparkline}
                    color={gain ? '#16a34a' : '#dc2626'}
                    width={36}
                    height={18}
                  />
                  <div className="text-right flex-shrink-0 w-14">
                    <p className="text-[11px] font-semibold text-gray-900">₦{ticker.price.toFixed(2)}</p>
                    <p className={`text-[9px] font-semibold ${gain ? 'text-green-600' : 'text-red-500'}`}>
                      {gain ? '+' : ''}{ticker.changePercent.toFixed(2)}%
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Right: Chart Panel ── */}
        <div className="flex-1 flex flex-col min-w-0 px-3 py-3 gap-2">

          {/* Ticker header */}
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-semibold text-gray-900">{selected.symbol}</span>
                <span className="text-xs text-gray-500 leading-tight">{selected.name}</span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-lg font-semibold text-gray-900">₦{lastBar.close.toFixed(2)}</span>
                <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${isGain ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                  {isGain ? '+' : ''}{priceChange.toFixed(2)} ({isGain ? '+' : ''}{pctChange.toFixed(2)}%)
                </span>
              </div>
              <p className="text-[10px] text-gray-400 mt-0.5">NSE · ₦ · {timeFilter} range</p>
            </div>

            {/* OHLCV mini stats */}
            <div className="flex gap-2 text-right flex-wrap">
              {[
                { label: 'Open',  value: `₦${lastBar.open.toFixed(2)}` },
                { label: 'High',  value: `₦${lastBar.high.toFixed(2)}`, color: 'text-green-600' },
                { label: 'Low',   value: `₦${lastBar.low.toFixed(2)}`,  color: 'text-red-500' },
                { label: 'Vol',   value: selected.volume },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className="text-[9px] text-gray-400 uppercase font-semibold">{s.label}</p>
                  <p className={`text-[10px] font-semibold ${s.color ?? 'text-gray-800'}`}>{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Time filters */}
          <div className="flex items-center gap-1 flex-wrap">
            {CHART_TIME_FILTERS.map(f => (
              <button
                key={f}
                onClick={() => handleTimeFilter(f)}
                className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-md transition-all duration-200
                  ${timeFilter === f
                    ? 'bg-[#8B1A1A] text-white shadow-sm'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Chart type selector */}
          <div className="flex items-center gap-1">
            {CHART_MODES.map(mode => (
              <button
                key={mode}
                onClick={() => setChartMode(mode)}
                title={mode}
                className={`flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-lg border transition-all
                  ${chartMode === mode
                    ? 'border-[#8B1A1A] text-[#8B1A1A] bg-red-50'
                    : 'border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600'}`}
              >
                {CHART_ICONS[mode]}
                <span className="hidden sm:inline">{mode}</span>
              </button>
            ))}
          </div>

          {/* ─── Candlestick / Chart ─── */}
          <div className="flex-1 bg-gray-50/40 rounded-xl border border-gray-100 overflow-hidden relative p-1">
            <div className="absolute inset-0 flex items-stretch justify-stretch p-1">
              <CandlestickChartResponsive
                data={ohlcvData}
                chartType={chartMode}
                animKey={animKey}
                isGain={isGain}
              />
            </div>
          </div>

          {/* Hover hint */}
          <p className="text-[9px] text-gray-300 text-center">Hover chart for OHLCV crosshair</p>
        </div>
      </div>
    </div>
  )
}

// Responsive wrapper that measures container size
function CandlestickChartResponsive({
  data,
  chartType,
  animKey,
  isGain,
}: {
  data: OHLCVBar[]
  chartType: ChartMode
  animKey: string
  isGain: boolean
}) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [dims, setDims] = React.useState({ width: 320, height: 170 })

  React.useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(entries => {
      const e = entries[0]
      if (e) {
        setDims({
          width: Math.max(200, Math.floor(e.contentRect.width)),
          height: Math.max(120, Math.floor(e.contentRect.height)),
        })
      }
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="w-full h-full">
      <CandlestickChart
        data={data}
        width={dims.width}
        height={dims.height}
        chartType={chartType}
        animKey={animKey}
        color={isGain ? '#16a34a' : '#dc2626'}
        timeFilter={animKey}
      />
    </div>
  )
}

