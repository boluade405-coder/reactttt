import * as React from 'react'
import SparklineChart from '../features/SparklineChart'

interface Props {
  data: number[]
  color?: string
  width?: number
  height?: number
  filled?: boolean
  className?: string
}

export default function Sparkline({ data, color = '#16a34a', width = 64, height = 28, filled = true, className = '' }: Props) {
  if (!data || data.length < 2) return null

  return (
    <SparklineChart
      data={data}
      color={color}
      width={width}
      height={height}
      filled={filled}
      className={className}
    />
  )
}
