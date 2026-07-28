export type TimeFrame = '1D' | '1W' | '1M' | '1Q' | '1Y' | '5Y'

export interface TaxTransaction {
  transactionId: string
  state: string
  taxType: string
  amount: number
  timestamp: string
}

export interface ChartDataPoint {
  x: string
  y: number
  iso: string
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

function startOfDay(d: Date) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()) }
function startOfHour(d: Date) { return new Date(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()) }
function startOfWeek(d: Date) { const day = d.getDay(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - day) }
function startOfMonth(d: Date) { return new Date(d.getFullYear(), d.getMonth(), 1) }
function startOfQuarter(d: Date) { const q = Math.floor(d.getMonth() / 3); return new Date(d.getFullYear(), q * 3, 1) }
function startOfYear(d: Date) { return new Date(d.getFullYear(), 0, 1) }

function pad(n: number) { return n.toString().padStart(2, '0') }

function intervalKey(date: Date, frame: TimeFrame): string {
  if (frame === '1D') return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:00`
  if (frame === '1W') return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
  if (frame === '1M' || frame === '1Q') return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
  if (frame === '1Y') return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`
  return `${date.getFullYear()}`
}

function displayLabel(date: Date, frame: TimeFrame): string {
  if (frame === '1D') return `${pad(date.getHours())}:00`
  if (frame === '1W') return DAYS[date.getDay()]
  if (frame === '1M') return `${date.getDate()} ${MONTHS[date.getMonth()]}`
  if (frame === '1Q') return `${MONTHS[date.getMonth()].slice(0, 3)}`
  if (frame === '1Y') return `${MONTHS[date.getMonth()].slice(0, 3)}`
  return `${date.getFullYear()}`
}

export function aggregateTransactions(transactions: TaxTransaction[], frame: TimeFrame): ChartDataPoint[] {
  const grouped = new Map<string, number>()
  let minTime = Number.POSITIVE_INFINITY
  let maxTime = Number.NEGATIVE_INFINITY

  for (const tx of transactions) {
    const d = new Date(tx.timestamp)
    const key = intervalKey(d, frame)
    grouped.set(key, (grouped.get(key) || 0) + tx.amount)
    const t = d.getTime()
    if (t < minTime) minTime = t
    if (t > maxTime) maxTime = t
  }

  if (!isFinite(minTime) || !isFinite(maxTime)) return []

  const sortedKeys = Array.from(grouped.keys()).sort()
  return sortedKeys.map(iso => {
    const [, md, dd, ...rest] = iso.split(/[-T:]/)
    const monthIdx = md ? Number(md) - 1 : 0
    const day = dd ? Number(dd) : 1
    const date = new Date(new Date(iso).getFullYear(), monthIdx, day)
    return {
      x: displayLabel(date, frame),
      y: grouped.get(iso) || 0,
      iso,
    }
  })
}

export function timeFilterToMs(frame: TimeFrame): number {
  switch (frame) {
    case '1D': return 24 * 60 * 60 * 1000
    case '1W': return 7 * 24 * 60 * 60 * 1000
    case '1M': return 31 * 24 * 60 * 60 * 1000
    case '1Q': return 92 * 24 * 60 * 60 * 1000
    case '1Y': return 365 * 24 * 60 * 60 * 1000
    case '5Y': return 5 * 365 * 24 * 60 * 60 * 1000
  }
}