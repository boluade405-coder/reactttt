export interface KpiCardData {
  label: string
  value: string
  subValue?: string
  badge?: string
  badgeColor?: string
  percentage?: number
  progressColor?: string
  extraLines?: string[]
  note?: string
  accentColor?: string
  trend?: 'up' | 'down' | 'neutral'
}
