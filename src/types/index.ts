export interface NavItem {
  label: string
  path: string
  icon?: string
  children?: NavItem[]
}

export interface KPICard {
  id: string
  label: string
  value: string
  subLabel: string
  iconType: 'trend-up' | 'target' | 'alert' | 'check' | 'clock' | 'users'
  iconColor: string
  iconBg: string
  trend?: number
  trendLabel?: string
}

export interface TaxType {
  name: string
  currentYear: number
  previousYear: number
  color: string
}

export interface ETOOption {
  id: string
  label: string
}

export interface PerformanceData {
  previousYear: number
  achieved: number
  achievedPercent: number
  remaining: number
  remainingPercent: number
  ytdRevenue: number
  revenueTarget: number
  outstanding: number
}

export interface Taxpayer {
  id: string
  name: string
  tin: string
  office: string
  segment: 'Medium' | 'Emerging'
  status: 'Filed' | 'Pending' | 'Overdue'
  revenue: number
  riskScore: number
  lastFiled: string
}

export interface FeedbackItem {
  id: string
  author: string
  email: string
  category: 'Data Quality' | 'Access Request' | 'System Issue' | 'Recommendation' | 'Other'
  status: 'Open' | 'Pending' | 'Resolved'
  message: string
  date: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'warning' | 'info' | 'success' | 'error'
  time: string
  read: boolean
  route?: string
}

export interface MonthlyRevenue {
  month: string
  revenue: number
  target: number
}

export interface StockTicker {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: string
  sparkline: number[]
}

export interface RevenuePerformanceRow {
  office: string
  target: number
  collected: number
  percent: number
  previousYear: number
  variance: number
}

