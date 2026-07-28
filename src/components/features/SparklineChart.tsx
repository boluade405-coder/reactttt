import React from 'react'

interface Props {
  data: number[]
  color?: string
  width?: number
  height?: number
  filled?: boolean
  className?: string
}

export default function SparklineChart({ data, color = '#16a34a', width = 64, height = 28, filled = true, className = '' }: Props) {
  if (!data || data.length < 2) return null

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const padY = 2

  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width
    const y = padY + ((1 - (v - min) / range) * (height - padY * 2))
    return `${x},${y}`
  })

  const polyline = pts.join(' ')
  const first = pts[0]
  const last = pts[pts.length - 1]
  const [lx] = last.split(',')

  const areaPath = `M ${pts[0]} L ${pts.join(' L ')} L ${lx},${height} L 0,${height} Z`

  return (
    <svg width={width} height={height} className={`sparkline-svg overflow-visible ${className}`}>
      {filled && (
        <path
          d={areaPath}
          fill={color}
          fillOpacity={0.12}
        />
      )}
      <polyline
        points={polyline}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* End dot */}
      {(() => {
        const [ex, ey] = last.split(',')
        return <circle cx={ex} cy={ey} r="2" fill={color} />
      })()}
    </svg>
  )
}

