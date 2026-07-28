import React, { useState, useMemo } from 'react'
import { aggregateTransactions, type TimeFrame, type TaxTransaction } from '../../lib/revenue'

type ChartType = 'bar' | 'line' | 'area'

interface Props {
  transactions: TaxTransaction[]
  state?: string
  taxType?: string
  chartType?: ChartType
  className?: string
}

const FRAMES: { key: TimeFrame; label: string }[] = [
  { key: '1D', label: '1D' },
  { key: '1W', label: '1W' },
  { key: '1M', label: '1M' },
  { key: '1Q', label: '1Q' },
  { key: '1Y', label: '1Y' },
  { key: '5Y', label: '5Y' },
]

const GRID_COLOR = '#e2e8f0'
const AXIS_COLOR = '#64748b'
const LINE_COLOR = '#8B1A1A'
const AREA_COLOR = '#fef2f2'
const BAR_COLOR = '#8B1A1A'

function formatTick(value: number) {
  if (value >= 1_000_000_000) return `₦${(value / 1_000_000_000).toFixed(1)}b`
  if (value >= 1_000_000) return `₦${(value / 1_000_000).toFixed(1)}m`
  if (value >= 1_000) return `₦${(value / 1_000).toFixed(0)}k`
  return `₦${value.toFixed(0)}`
}

export default function RevenueTimeSeriesChart({ transactions, state, taxType, chartType: propChartType, className = '' }: Props) {
  const [frame, setFrame] = useState<TimeFrame>('1M')
  const [chartType, setChartType] = useState<ChartType>(propChartType ?? 'area')

  const filtered = useMemo(() => {
    return transactions.filter(tx => {
      if (state && tx.state !== state) return false
      if (taxType && tx.taxType !== taxType) return false
      return true
    })
  }, [transactions, state, taxType])

  const data = useMemo(() => aggregateTransactions(filtered, frame), [filtered, frame])

  // Fixed internal coordinate system; the SVG scales responsively via viewBox.
  const W = 720
  const H = 320
  const PL = 56
  const PR = 18
  const PT = 24
  const PB = 36
  const chartW = W - PL - PR
  const chartH = H - PT - PB

  const maxValue = Math.max(...data.map(d => d.y), 1)
  const step = chartW / Math.max(data.length, 1)

  // Use distinct px/py keys so the spread label `x` never overwrites coordinates.
  const points = data.map((item, index) => ({
    px: PL + index * step + step * 0.5,
    py: PT + chartH - (item.y / maxValue) * chartH,
    ...item,
  }))

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.px},${p.py}`).join(' ')
  const areaPath = points.length > 1
    ? `${linePath} L ${points[points.length - 1].px},${PT + chartH} L ${points[0].px},${PT + chartH} Z`
    : ''

  const yLines = Array.from({ length: 5 }, (_, i) => {
    const value = maxValue * (1 - i / 4)
    return { y: PT + (chartH * i) / 4, label: formatTick(value) }
  })

  return (
    <div className={`nrs-card p-5 ${className}`}>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Revenue Trend</p>
          <p className="text-[10px] text-gray-400 mt-0.5">
            {state ? `${state}` : 'All states'} {taxType ? `· ${taxType}` : ''}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            {FRAMES.map(f => (
              <button
                key={f.key}
                onClick={() => setFrame(f.key)}
                className={`px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${frame === f.key ? 'bg-[#8B1A1A] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            {(['area', 'line', 'bar'] as ChartType[]).map(ct => (
              <button
                key={ct}
                onClick={() => setChartType(ct)}
                className={`px-2.5 py-1.5 text-[11px] font-semibold capitalize transition-colors ${chartType === ct ? 'bg-[#8B1A1A] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
              >
                {ct}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive: SVG scales to container width, no horizontal scroll */}
      <div className="w-full">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto"
          role="img"
          aria-label="Revenue trend chart"
        >
          {/* Grid */}
          {yLines.map((line, i) => (
            <g key={i}>
              <line x1={PL} x2={W - PR} y1={line.y} y2={line.y} stroke={GRID_COLOR} strokeWidth="1" strokeDasharray={i ? '4 4' : 'none'} />
              <text x={PL - 8} y={line.y + 4} textAnchor="end" fontSize="9" fill={AXIS_COLOR} fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">{line.label}</text>
            </g>
          ))}

          {/* Axes */}
          <line x1={PL} y1={PT} x2={PL} y2={PT + chartH} stroke={AXIS_COLOR} strokeWidth="1.5" />
          <line x1={PL} y1={PT + chartH} x2={W - PR} y2={PT + chartH} stroke={AXIS_COLOR} strokeWidth="1.5" />

          {/* Area */}
          {chartType === 'area' && points.length > 1 && (
            <path d={areaPath} fill={AREA_COLOR} />
          )}

          {/* Bars */}
          {chartType === 'bar' && points.map((p, i) => {
            const barW = Math.max(18, step * 0.55)
            const x = PL + i * step + (step - barW) / 2
            const h = PT + chartH - p.py
            return (
              <rect key={`bar-${p.iso}`} x={x} y={p.py} width={barW} height={Math.max(0, h)} rx="10" fill={BAR_COLOR} fillOpacity="0.92" />
            )
          })}

          {/* Line */}
          {(chartType === 'line' || chartType === 'area') && points.length > 0 && (
            <path d={linePath} fill="none" stroke={LINE_COLOR} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          )}

          {/* Dots on line/area */}
          {(chartType === 'line' || chartType === 'area') && points.map((p, i) => (
            <circle key={`dot-${p.iso}`} cx={p.px} cy={p.py} r="4" fill="white" stroke={LINE_COLOR} strokeWidth="2" />
          ))}

          {/* X labels */}
          {points.map((p, i) => (
            <text key={`x-${p.iso}`} x={p.px} y={H - 8} textAnchor="middle" fontSize="9" fill={AXIS_COLOR} fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif">
              {p.x}
            </text>
          ))}
        </svg>
      </div>
    </div>
  )
}