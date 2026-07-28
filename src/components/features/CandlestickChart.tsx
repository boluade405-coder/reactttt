import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react'

export interface OHLCVBar {
  date: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

interface CrosshairData {
  x: number
  y: number
  bar: OHLCVBar
  screenX: number
  screenY: number
}

interface Props {
  data: OHLCVBar[]
  width?: number
  height?: number
  color?: string        // base up-candle color
  timeFilter: string
  chartType: 'Candlestick' | 'Line' | 'Area' | 'Mountain' | 'Volume'
  animKey: string       // change to trigger re-animation
}

const UP_COLOR = '#16a34a'
const DOWN_COLOR = '#dc2626'
const VOLUME_COLOR = '#94a3b8'
const GRID_COLOR = '#f1f5f9'
const AXIS_COLOR = '#94a3b8'

export default function CandlestickChart({
  data,
  width = 340,
  height = 180,
  timeFilter,
  chartType,
  animKey,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [crosshair, setCrosshair] = useState<CrosshairData | null>(null)
  const [animated, setAnimated] = useState(false)
  const [prevKey, setPrevKey] = useState(animKey)

  // Trigger animation on data change
  useEffect(() => {
    if (animKey !== prevKey) {
      setAnimated(false)
      setPrevKey(animKey)
      const t = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimated(true))
      })
      return () => cancelAnimationFrame(t)
    }
  }, [animKey, prevKey])

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 50)
    return () => clearTimeout(t)
  }, [])

  const PAD = { top: 16, right: 12, bottom: 32, left: 52 }
  const chartW = width - PAD.left - PAD.right
  const chartH = height - PAD.top - PAD.bottom

  const volumeH = chartType === 'Volume' ? chartH : Math.floor(chartH * 0.18)
  const priceH = chartType === 'Volume' ? 0 : chartH - volumeH - 4

  const prices = data.flatMap(d => [d.high, d.low])
  const minP = Math.min(...prices)
  const maxP = Math.max(...prices)
  const priceRange = maxP - minP || 1
  const pricePad = priceRange * 0.08

  const volumes = data.map(d => d.volume)
  const maxVol = Math.max(...volumes) || 1

  const scaleY = (price: number) =>
    PAD.top + priceH * (1 - (price - (minP - pricePad)) / (priceRange + pricePad * 2))

  const scaleVolY = (vol: number) =>
    PAD.top + priceH + 4 + volumeH * (1 - vol / maxVol)

  const barW = Math.max(2, Math.min(12, chartW / data.length - 2))
  const barX = (i: number) => PAD.left + (i + 0.5) * (chartW / data.length)

  // Price grid lines
  const gridLines = useMemo(() => {
    const count = 4
    return Array.from({ length: count + 1 }, (_, i) => {
      const price = minP - pricePad + (priceRange + pricePad * 2) * (i / count)
      return { y: scaleY(price), label: formatPrice(price) }
    })
  }, [data, priceH])

  function formatPrice(p: number) {
    if (p >= 1000) return `₦${(p / 1000).toFixed(1)}k`
    return `₦${p.toFixed(2)}`
  }

  function formatVolume(v: number) {
    if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`
    if (v >= 1_000) return `${(v / 1_000).toFixed(0)}K`
    return String(v)
  }

  // X-axis labels — show ~5 evenly distributed
  const xLabels = useMemo(() => {
    const count = Math.min(5, data.length)
    return Array.from({ length: count }, (_, i) => {
      const idx = Math.round(i * (data.length - 1) / (count - 1))
      return { x: barX(idx), label: data[idx]?.date.slice(5) ?? '' }
    })
  }, [data])

  // Line/Area path
  const closePts = data.map((d, i) => ({ x: barX(i), y: scaleY(d.close) }))
  const linePath = closePts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ')
  const areaPath = closePts.length > 0
    ? `${linePath} L ${closePts[closePts.length - 1].x},${PAD.top + priceH} L ${PAD.left},${PAD.top + priceH} Z`
    : ''

  // Crosshair handling
  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect || data.length === 0) return
    const mx = e.clientX - rect.left - PAD.left
    const ratio = mx / chartW
    const idx = Math.round(ratio * (data.length - 1))
    const clampedIdx = Math.max(0, Math.min(data.length - 1, idx))
    const bar = data[clampedIdx]
    setCrosshair({
      x: barX(clampedIdx),
      y: e.clientY - rect.top,
      bar,
      screenX: e.clientX - rect.left,
      screenY: e.clientY - rect.top,
    })
  }, [data, chartW, PAD.left])

  const handleMouseLeave = useCallback(() => setCrosshair(null), [])

  const isGain = data.length > 1
    ? data[data.length - 1].close >= data[0].open
    : true
  const lineColor = isGain ? UP_COLOR : DOWN_COLOR

  // Clip path key based on animation state
  const clipId = `clip-${animKey.replace(/\W/g, '')}`
  const gradId = `grad-${animKey.replace(/\W/g, '')}`

  return (
    <div className="relative select-none" style={{ width, height }}>
      <svg
        ref={svgRef}
        width={width}
        height={height}
        className="overflow-visible cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <defs>
          {/* Clip rect that expands on mount for animation */}
          <clipPath id={clipId}>
            <rect
              x={PAD.left}
              y={PAD.top - 4}
              width={animated ? chartW : 0}
              height={chartH + 8}
              style={{ transition: animated ? 'width 0.65s cubic-bezier(0.4,0,0.2,1)' : 'none' }}
            />
          </clipPath>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lineColor} stopOpacity="0.25" />
            <stop offset="100%" stopColor={lineColor} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect x={PAD.left} y={PAD.top} width={chartW} height={chartH} fill="transparent" />

        {/* Grid Lines */}
        {gridLines.map((g, i) => (
          <g key={i}>
            <line
              x1={PAD.left} y1={g.y}
              x2={PAD.left + chartW} y2={g.y}
              stroke={GRID_COLOR} strokeWidth="1"
            />
            <text
              x={PAD.left - 6} y={g.y}
              textAnchor="end" dominantBaseline="middle"
              fontSize="9" fill={AXIS_COLOR} fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif"
            >
              {g.label}
            </text>
          </g>
        ))}

        {/* X-axis labels */}
        {xLabels.map((xl, i) => (
          <text
            key={i}
            x={xl.x} y={PAD.top + chartH + 12}
            textAnchor="middle" fontSize="9" fill={AXIS_COLOR}
            fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif"
          >
            {xl.label}
          </text>
        ))}

        {/* === Chart Content (clipped for animation) === */}
        <g clipPath={`url(#${clipId})`}>

          {/* Volume bars */}
          {chartType !== 'Line' && chartType !== 'Area' && data.map((bar, i) => {
            const isUp = bar.close >= bar.open
            const volY = scaleVolY(bar.volume)
            const volH2 = PAD.top + priceH + 4 + volumeH - volY
            return (
              <rect
                key={`vol-${i}`}
                x={barX(i) - barW / 2}
                y={volY}
                width={barW}
                height={Math.max(1, volH2)}
                fill={isUp ? UP_COLOR : DOWN_COLOR}
                fillOpacity={0.3}
                rx={1}
              />
            )
          })}

          {/* Candlestick bars */}
          {chartType === 'Candlestick' && data.map((bar, i) => {
            const isUp = bar.close >= bar.open
            const color = isUp ? UP_COLOR : DOWN_COLOR
            const bodyTop = scaleY(Math.max(bar.open, bar.close))
            const bodyBot = scaleY(Math.min(bar.open, bar.close))
            const bodyH2 = Math.max(1, bodyBot - bodyTop)
            const wickTop = scaleY(bar.high)
            const wickBot = scaleY(bar.low)
            const cx = barX(i)
            return (
              <g key={`cs-${i}`}>
                {/* Wick */}
                <line x1={cx} y1={wickTop} x2={cx} y2={bodyTop} stroke={color} strokeWidth="1.2" />
                <line x1={cx} y1={bodyBot} x2={cx} y2={wickBot} stroke={color} strokeWidth="1.2" />
                {/* Body */}
                <rect
                  x={cx - barW / 2}
                  y={bodyTop}
                  width={barW}
                  height={bodyH2}
                  fill={isUp ? 'none' : color}
                  stroke={color}
                  strokeWidth="1.2"
                  rx={1}
                  fillOpacity={isUp ? 1 : 1}
                />
              </g>
            )
          })}

          {/* Volume-only chart */}
          {chartType === 'Volume' && data.map((bar, i) => {
            const isUp = bar.close >= bar.open
            const volFull = PAD.top + chartH
            const volTop = PAD.top + chartH * (1 - bar.volume / maxVol) * 0.9
            return (
              <rect
                key={`vol2-${i}`}
                x={barX(i) - barW / 2}
                y={volTop}
                width={barW}
                height={volFull - volTop}
                fill={isUp ? UP_COLOR : DOWN_COLOR}
                fillOpacity={0.7}
                rx={1.5}
              />
            )
          })}

          {/* Line chart */}
          {(chartType === 'Line' || chartType === 'Mountain') && (
            <path d={linePath} fill="none" stroke={lineColor} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          )}

          {/* Area chart */}
          {(chartType === 'Area' || chartType === 'Mountain') && (
            <>
              <path d={areaPath} fill={`url(#${gradId})`} />
              <path d={linePath} fill="none" stroke={lineColor} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            </>
          )}

        </g>

        {/* Axes border */}
        <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + chartH} stroke="#e2e8f0" strokeWidth="1" />
        <line x1={PAD.left} y1={PAD.top + chartH} x2={PAD.left + chartW} y2={PAD.top + chartH} stroke="#e2e8f0" strokeWidth="1" />

        {/* === Crosshair === */}
        {crosshair && (
          <g pointerEvents="none">
            {/* Vertical line */}
            <line
              x1={crosshair.x} y1={PAD.top - 4}
              x2={crosshair.x} y2={PAD.top + chartH}
              stroke="#64748b" strokeWidth="1" strokeDasharray="3,3"
            />
            {/* Horizontal line at close price */}
            <line
              x1={PAD.left} y1={scaleY(crosshair.bar.close)}
              x2={PAD.left + chartW} y2={scaleY(crosshair.bar.close)}
              stroke="#64748b" strokeWidth="1" strokeDasharray="3,3"
            />
            {/* Price label on Y axis */}
            <rect
              x={PAD.left - 52} y={scaleY(crosshair.bar.close) - 9}
              width={50} height={18} rx={4}
              fill="#1e293b"
            />
            <text
              x={PAD.left - 27} y={scaleY(crosshair.bar.close) + 1}
              textAnchor="middle" dominantBaseline="middle"
              fontSize="9" fill="white" fontWeight="600"
              fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif"
            >
              {formatPrice(crosshair.bar.close)}
            </text>
            {/* Dot on line */}
            <circle
              cx={crosshair.x}
              cy={scaleY(crosshair.bar.close)}
              r="3.5" fill={lineColor} stroke="white" strokeWidth="1.5"
            />
          </g>
        )}
      </svg>

      {/* Floating tooltip */}
      {crosshair && (() => {
        const bar = crosshair.bar
        const isUp = bar.close >= bar.open
        const tooltipX = crosshair.screenX > width * 0.65 ? crosshair.screenX - 146 : crosshair.screenX + 10
        const tooltipY = Math.max(PAD.top, Math.min(crosshair.screenY - 40, height - 110))
        return (
          <div
            className="absolute pointer-events-none z-30 bg-gray-900/95 text-white rounded-xl shadow-2xl p-3 w-36 backdrop-blur"
            style={{ left: tooltipX, top: tooltipY, fontSize: 11 }}
          >
            <p className="text-[10px] text-gray-400 font-semibold mb-1.5 border-b border-white/10 pb-1">{bar.date}</p>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-gray-400">Open</span>
                <span className="font-semibold">{formatPrice(bar.open)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">High</span>
                <span className="font-semibold text-green-400">{formatPrice(bar.high)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Low</span>
                <span className="font-semibold text-red-400">{formatPrice(bar.low)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Close</span>
                <span className={`font-semibold ${isUp ? 'text-green-400' : 'text-red-400'}`}>{formatPrice(bar.close)}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-1 mt-1">
                <span className="text-gray-400">Vol</span>
                <span className="font-semibold text-blue-300">{formatVolume(bar.volume)}</span>
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}


