import type { TaxTransaction } from '../lib/revenue'

const STATES = ['Lagos', 'Abuja', 'Port Harcourt', 'Enugu', 'Abakaliki', 'Kano'] as const
const TAX_TYPES = ['CIT', 'VAT', 'PAYE', 'WHT', 'Stamp Duty'] as const

function rand(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min }
function randFloat(min: number, max: number) { return Math.round((Math.random() * (max - min) + min) * 100) / 100 }
function pick<T>(arr: readonly T[]): T { return arr[rand(0, arr.length - 1)] }

function generateTransactions(count: number): TaxTransaction[] {
  const txns: TaxTransaction[] = []
  // Generate 120 days back from 2026-07-10
  const base = new Date('2026-07-10T00:00:00Z')
  for (let i = 0; i < count; i++) {
    const daysBack = rand(0, 120)
    const hours = rand(0, 23)
    const mins = rand(0, 59)
    const d = new Date(base)
    d.setUTCDate(d.getUTCDate() - daysBack)
    d.setUTCHours(hours, mins, 0, 0)

    txns.push({
      transactionId: `TX${String(i + 1).padStart(3, '0')}`,
      state: pick(STATES),
      taxType: pick(TAX_TYPES),
      amount: randFloat(50000, 2500000),
      timestamp: d.toISOString(),
    })
  }
  return txns.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
}

export const SAMPLE_TRANSACTIONS = generateTransactions(600)