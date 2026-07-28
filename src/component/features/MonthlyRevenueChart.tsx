import React, { useMemo, useState, useEffect, useRef } from 'react'
import type { MonthlyRevenue } from '../../types'

type ChartType = 'bar' | 'line' | 'area'

interface Props {
  data: MonthlyRevenue[]
  chartType: ChartType
  width?: number
  height?: number
}

const GRID_COLOR = '#e2e8f0'
const AXIS_COLOR = '#64748b'
const LINE_COLOR = '#8B1A1A'
const AREA_COLOR = '#fef2f2'
const BAR_COLOR = '#8B1A1A'
const TARGET_COLOR = '#cbd5e1'

function formatTick(value: number) {
  if (value >= 1_000_000) return `₦${(value / 1_000_000).toFixed(1)}m`
  if (value >= 1_000) return `₦${(value / 1_000).toFixed(0)}k`
  return `₦${value.toFixed(0)}`
}

export default function MonthlyRevenueChart({
  data,
  chartType,
  width = 720,
  height = 320,
}: Props) {
  const [mounted, setMounted] = useState(false)
  const lineRef = useRef<SVGPathElement | null>(null)
  const [lineLen, setLineLen] = useState(0)
  const areaRef = useRef<SVGPathElement | null>(null)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80)
    return () => clearTimeout(t)
  }, [data, chartType])
  const validData = data.length > 0 ? data : [{ month: '', revenue: 0, target: 0 }]
  const W = width
  const H = height
  const PL = 50
  const PR = 18
  const PT = 24
  const PB = 32
  const chartWidth = W - PL - PR
  const chartHeight = H - PT - PB

  const maxValue = Math.max(...validData.flatMap(d => [d.revenue, d.target]), 1)
  const step = chartWidth / Math.max(validData.length, 1)

  const points = validData.map((item, index) => {
    const x = PL + index * step + step * 0.5
    const y = PT + chartHeight - (item.revenue / maxValue) * chartHeight
    return { ...item, x, y }
  })

  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x},${point.y}`).join(' ')
  const areaPath = points.length > 1
    ? `${linePath} L ${points[points.length - 1].x},${PT + chartHeight} L ${points[0].x},${PT + chartHeight} Z`
    : ''

  useEffect(() => {
    if (lineRef.current) {
      try {
        const len = Math.ceil(lineRef.current.getTotalLength())
        setLineLen(len)
      } catch {}
    }
    if (areaRef.current) {
      try { areaRef.current.getTotalLength() } catch {}
    }
  }, [linePath, areaPath])

  const ySteps = 4
  const yLines = Array.from({ length: ySteps + 1 }, (_, index) => {
    const value = maxValue * (1 - index / ySteps)
    return {
      y: PT + (chartHeight * index) / ySteps,
      label: formatTick(value),
    }
  })

  return (
    <div className="w-full overflow-hidden">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="w-full">
        {/* Grid and axes */}
        {yLines.map((line, idx) => (
          <g key={idx}>
            <line
              x1={PL}
              x2={W - PR}
              y1={line.y}
              y2={line.y}
              stroke={GRID_COLOR}
              strokeWidth={idx === ySteps ? 1.5 : 1}
              strokeDasharray={idx === ySteps ? 'none' : '4 4'}
            />
            <text
              x={PL - 10}
              y={line.y + 4}
              textAnchor="end"
              fontSize="9"
              fill={AXIS_COLOR}
              fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif"
            >
              {line.label}
            </text>
          </g>
        ))}

        <line x1={PL} y1={PT} x2={PL} y2={PT + chartHeight} stroke={AXIS_COLOR} strokeWidth="1.5" />
        <line x1={PL} y1={PT + chartHeight} x2={W - PR} y2={PT + chartHeight} stroke={AXIS_COLOR} strokeWidth="1.5" />

        {/* Target line */}
        <line
          x1={PL}
          x2={W - PR}
          y1={PT + chartHeight - (validData[0].target / maxValue) * chartHeight}
          y2={PT + chartHeight - (validData[0].target / maxValue) * chartHeight}
          stroke={TARGET_COLOR}
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <text
          x={W - PR}
          y={PT + chartHeight - (validData[0].target / maxValue) * chartHeight - 8}
          textAnchor="end"
          fontSize="9"
          fill="#6b7280"
          fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif"
        >
          Target
        </text>

        {/* Bar chart */}
        {chartType === 'bar' && points.map((point, index) => {
          const barWidth = Math.max(16, step * 0.52)
          const x = PL + index * step + (step - barWidth) / 2
          const heightValue = PT + chartHeight - point.y
          const barY = mounted ? point.y : PT + chartHeight
          const barH = mounted ? Math.max(0, heightValue) : 0
          return (
            <rect
              key={point.month || index}
              x={x}
              y={barY}
              width={barWidth}
              height={barH}
              rx="10"
              fill={BAR_COLOR}
              fillOpacity="0.92"
              style={{ transition: 'y 700ms cubic-bezier(.2,.8,.2,1), height 700ms cubic-bezier(.2,.8,.2,1)' }}
            />
          )
        })}

        {/* Area chart */}
        {chartType === 'area' && points.length > 1 && (
          <path ref={areaRef} d={areaPath} fill={AREA_COLOR} style={{ fillOpacity: mounted ? 1 : 0, transition: 'fill-opacity 650ms ease' }} />
        )}

        {/* Line chart */}
        {(chartType === 'line' || chartType === 'area') && points.length > 0 && (
          <path
            ref={lineRef}
            d={linePath}
            fill="none"
            stroke={LINE_COLOR}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: lineLen,
              strokeDashoffset: mounted ? 0 : lineLen,
              transition: 'stroke-dashoffset 850ms cubic-bezier(.2,.8,.2,1)'
            }}
          />
        )}

        {/* Line dots */}
        {(chartType === 'line' || chartType === 'area') && points.map((point, index) => (
          <circle
            key={`dot-${point.month || index}`}
            cx={point.x}
            cy={point.y}
            r="4"
            fill="white"
            stroke={LINE_COLOR}
            strokeWidth="2"
            style={{ transformOrigin: `${point.x}px ${point.y}px`, transform: mounted ? 'scale(1)' : 'scale(0.001)', transition: 'transform 420ms cubic-bezier(.2,.8,.2,1) 220ms' }}
          />
        ))}

        {/* Month labels */}
        {points.map((point, index) => (
          <text
            key={`month-${point.month || index}`}
            x={point.x}
            y={H - 8}
            textAnchor="middle"
            fontSize="9"
            fill="#6b7280"
            fontFamily="'Raleway', 'Plus Jakarta Sans', sans-serif"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(6px)', transition: 'opacity 360ms ease, transform 360ms ease' }}
          >
            {point.month}
          </text>
        ))}
      </svg>
    </div>
  )
}


