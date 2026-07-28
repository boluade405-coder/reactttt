import type {
  ETOOption, PerformanceData, TaxType, Taxpayer,
  FeedbackItem, Notification, MonthlyRevenue, RevenuePerformanceRow, StockTicker
} from '../types'

export const ETO_OPTIONS: ETOOption[] = [
  { id: 'abakaliki', label: 'ETO ABAKALIKI' },
  { id: 'enugu', label: 'ETO ENUGU' },
  { id: 'lagos', label: 'ETO LAGOS' },
  { id: 'abuja', label: 'ETO ABUJA' },
  { id: 'kano', label: 'ETO KANO' },
  { id: 'ph', label: 'ETO PORT HARCOURT' },
]

export const ETO_PERFORMANCE: Record<string, PerformanceData> = {
  abakaliki: {
    previousYear: 90011196,
    achieved: 38,
    achievedPercent: 38,
    remaining: 62,
    remainingPercent: 62,
    ytdRevenue: 372463000,
    revenueTarget: 973816000,
    outstanding: -601354000,
  },
  enugu: {
    previousYear: 120543210,
    achieved: 52,
    achievedPercent: 52,
    remaining: 48,
    remainingPercent: 48,
    ytdRevenue: 624820000,
    revenueTarget: 1200000000,
    outstanding: -575180000,
  },
  lagos: {
    previousYear: 980000000,
    achieved: 67,
    achievedPercent: 67,
    remaining: 33,
    remainingPercent: 33,
    ytdRevenue: 3355000000,
    revenueTarget: 5007460000,
    outstanding: -1652460000,
  },
  abuja: {
    previousYear: 540000000,
    achieved: 44,
    achievedPercent: 44,
    remaining: 56,
    remainingPercent: 56,
    ytdRevenue: 1188000000,
    revenueTarget: 2700000000,
    outstanding: -1512000000,
  },
  kano: {
    previousYear: 310000000,
    achieved: 29,
    achievedPercent: 29,
    remaining: 71,
    remainingPercent: 71,
    ytdRevenue: 289000000,
    revenueTarget: 996000000,
    outstanding: -707000000,
  },
  ph: {
    previousYear: 450000000,
    achieved: 58,
    achievedPercent: 58,
    remaining: 42,
    remainingPercent: 42,
    ytdRevenue: 1044000000,
    revenueTarget: 1800000000,
    outstanding: -756000000,
  },
}

export interface TaxTypeDetail {
  name: string
  label: string
  description: string
  currentYear: number
  previousYear: number
  ytdRevenue: number
  monthRevenue: number
  selectedMonth: string
  monthlyData: { month: string; revenue: number }[]
  quarterRevenue: { Q1: number; Q2: number; Q3: number; Q4: number }
}

const TAX_TYPE_MASTER_LIST = [
  { name: 'CIT', label: 'Companies Income Tax', description: 'Corporate tax on company profits.' },
  { name: 'VAT', label: 'Value Added Tax', description: 'Tax on goods and services at point of sale.' },
  { name: 'EDT', label: 'Electronic Money Transfer Levy', description: 'Levy on electronic money transfers.' },
  { name: 'PTFL', label: 'Petroleum Training Fund Levy', description: 'Levy to support petroleum worker training.' },
  { name: 'WHT', label: 'Withholding Tax', description: 'Tax deducted at source on specified payments.' },
  { name: 'PAYE', label: 'Pay As You Earn', description: 'Income tax withheld from employee salaries.' },
  { name: 'WVAT', label: 'Withholding VAT', description: 'VAT withheld at source on goods and services.' },
  { name: 'SD', label: 'Stamp Duties', description: 'Duty charged on legal documents and transactions.' },
  { name: 'WSD', label: 'Withholding Stamp Duty', description: 'Stamp duty withheld at source.' },
  { name: 'GAMING', label: 'Gaming Tax / Gaming Levy', description: 'Tax on gaming and betting revenue.' },
  { name: 'EMTL', label: 'Electronic Money Transfer Levy', description: 'Secondary levy on electronic money transfers.' },
  { name: 'CGT', label: 'Capital Gains Tax', description: 'Tax on profit from asset disposals.' },
  { name: 'NASENI', label: 'National Agency for Science and Engineering Infrastructure Levy', description: 'Levy to fund science and engineering infrastructure.' },
  { name: 'TET', label: 'Tertiary Education Tax', description: 'Tax to support tertiary education institutions.' },
  { name: 'NITDEF', label: 'National Information Technology Development Fund Levy', description: 'Levy on IT businesses for technology development.' },
  { name: 'AMP', label: 'Approved Manufacturer Programme', description: 'Special levy program for approved manufacturers.' },
  { name: 'RYM', label: 'Rent Yield Monitoring', description: 'Monitoring levy on rental income yield.' },
  { name: 'RYP', label: 'Rent Yield Payment', description: 'Payment due on rental income yield.' },
  { name: 'DEV', label: 'Development Levy', description: 'Levies collected for local development projects.' },
  { name: 'PPT', label: 'Petroleum Profits Tax', description: 'Tax on profits earned from petroleum operations.' },
  { name: 'HCT', label: 'Hydrocarbon Tax', description: 'Tax on hydrocarbon production and sales.' },
  { name: 'PIT', label: 'Personal Income Tax', description: 'Income tax for individuals.' },
  { name: 'ESTIMATE_PPT', label: 'Estimated Petroleum Profits Tax', description: 'Estimated petroleum profits tax payable in advance.' },
  { name: 'ESTIMATE_HCT', label: 'Estimated Hydrocarbon Tax', description: 'Estimated hydrocarbon tax payable in advance.' },
  { name: 'VASP', label: 'Virtual Asset Service Provider Tax', description: 'Tax and registration fee for virtual asset service providers.' },
  { name: 'CBCR', label: 'Country-by-Country Reporting', description: 'Reporting levy for cross-border corporate tax compliance.' },
  { name: 'TP', label: 'Transfer Pricing', description: 'Tax compliance for related-party pricing transactions.' },
  { name: 'FSL', label: 'Financial Statements Levy', description: 'Levy for submission of financial statements.' },
  { name: 'IDL', label: 'Information Disclosure Levy', description: 'Levy for business information disclosure requirements.' },
  { name: 'ETRSD', label: 'Electronic Tax Receipt Stamp Duty', description: 'Stamp duty on electronic tax receipt issuance.' },
  { name: 'PRM', label: 'Payment Reference Management', description: 'Fee for managed payment reference services.' },
  { name: 'SMM', label: 'Small and Medium Manufacturers', description: 'Tax category for small and medium manufacturers.' },
  { name: 'CTR', label: 'Companies Tax Return', description: 'Return filing tax for companies.' },
  { name: 'ASI', label: 'Automatic Exchange of Information', description: 'Automatic sharing of information for tax transparency.' },
  { name: 'GFP', label: 'Government Fiscal Portal', description: 'Portal fee for government fiscal reporting.' },
  { name: 'SGB', label: 'Sugar Tax / Sugar-Sweetened Beverage Tax', description: 'Tax on sugar-sweetened beverages.' },
  { name: 'FEF', label: 'Federal Education Fund', description: 'Fund for federal education projects.' },
] as const

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const

function createTaxTypeDetail(entry: (typeof TAX_TYPE_MASTER_LIST)[number], index: number): TaxTypeDetail {
  const base = 360_000_000 + index * 12_000_000
  const monthlyData = MONTHS.slice(0, 7).map((month, monthIdx) => {
    const seasonal = 0.86 + monthIdx * 0.04 + (monthIdx % 2) * 0.03
    const variance = 0.95 + Math.sin(monthIdx * 0.9) * 0.05
    const revenue = Math.round(base * seasonal * variance / 1_000_000) * 1_000_000
    return { month: `${month} 2026`, revenue }
  })

  const q1 = monthlyData.slice(0, 3).reduce((sum, item) => sum + item.revenue, 0)
  const q2 = monthlyData.slice(3, 6).reduce((sum, item) => sum + item.revenue, 0)
  const q3 = monthlyData[6].revenue
  const q4 = Math.round((q1 + q2 + q3) * 0.24)
  const ytdRevenue = q1 + q2 + q3
  const currentYear = Math.max(24, 92 - index * 1.2)
  const previousYear = Math.max(16, Math.round(currentYear * (0.72 + (index % 4) * 0.04)))

  return {
    ...entry,
    currentYear,
    previousYear,
    ytdRevenue,
    monthRevenue: monthlyData[6].revenue,
    selectedMonth: 'Jul 2026',
    monthlyData,
    quarterRevenue: { Q1: q1, Q2: q2, Q3: q3, Q4: q4 },
  }
}

export const TAX_TYPE_DETAILS: TaxTypeDetail[] = TAX_TYPE_MASTER_LIST.map(createTaxTypeDetail)

export const TOP_TAX_TYPES: TaxType[] = TAX_TYPE_DETAILS
  .slice(0, 5)
  .map((item) => ({ name: item.name, currentYear: item.currentYear, previousYear: item.previousYear, color: '#8B1A1A' }))

export const MONTHLY_REVENUE: MonthlyRevenue[] = [
  { month: 'Jan', revenue: 42.3, target: 81.2 },
  { month: 'Feb', revenue: 38.1, target: 81.2 },
  { month: 'Mar', revenue: 51.7, target: 81.2 },
  { month: 'Apr', revenue: 48.2, target: 81.2 },
  { month: 'May', revenue: 62.4, target: 81.2 },
  { month: 'Jun', revenue: 57.9, target: 81.2 },
  { month: 'Jul', revenue: 71.8, target: 81.2 },
  { month: 'Aug', revenue: 0, target: 81.2 },
  { month: 'Sep', revenue: 0, target: 81.2 },
  { month: 'Oct', revenue: 0, target: 81.2 },
  { month: 'Nov', revenue: 0, target: 81.2 },
  { month: 'Dec', revenue: 0, target: 81.2 },
]

const BASE_TAXPAYERS: Taxpayer[] = [
  { id: 'TP001', name: 'IKEJA TECH VENTURES', tin: '89012345-0008', office: 'ETO Lagos', segment: 'Emerging', status: 'Filed', revenue: 44400000, riskScore: 22, lastFiled: '2026-06-15' },
  { id: 'TP002', name: 'GREENFIELD FARMS COOP', tin: '77023456-0012', office: 'ETO Enugu', segment: 'Medium', status: 'Overdue', revenue: 0, riskScore: 78, lastFiled: '2025-12-30' },
  { id: 'TP003', name: 'HORIZON LOGISTICS LTD', tin: '56034567-0021', office: 'ETO Abuja', segment: 'Medium', status: 'Filed', revenue: 62100000, riskScore: 15, lastFiled: '2026-06-20' },
  { id: 'TP004', name: 'NOVA RETAIL SOLUTIONS', tin: '63045678-0033', office: 'ETO Lagos', segment: 'Emerging', status: 'Pending', revenue: 18700000, riskScore: 45, lastFiled: '2026-03-10' },
  { id: 'TP005', name: 'APEX CONSTRUCTION CO.', tin: '91056789-0045', office: 'ETO Port Harcourt', segment: 'Medium', status: 'Filed', revenue: 95300000, riskScore: 8, lastFiled: '2026-06-28' },
  { id: 'TP006', name: 'STARLINK COMMS NIG.', tin: '48067890-0056', office: 'ETO Kano', segment: 'Emerging', status: 'Overdue', revenue: 0, riskScore: 82, lastFiled: '2025-11-15' },
  { id: 'TP007', name: 'DELTA POWER SERVICES', tin: '72078901-0067', office: 'ETO Abakaliki', segment: 'Medium', status: 'Filed', revenue: 38200000, riskScore: 30, lastFiled: '2026-06-10' },
  { id: 'TP008', name: 'BRIGHT FUTURE SCHOOLS', tin: '84089012-0078', office: 'ETO Enugu', segment: 'Emerging', status: 'Pending', revenue: 11500000, riskScore: 38, lastFiled: '2026-04-05' },
]

const TAXPAYER_PREFIXES = [
  'Atlas', 'Crescent', 'Pinnacle', 'Eastern', 'Legacy', 'Horizon', 'Summit', 'Unity', 'Praxis', 'Velocity', 'Apex', 'Falcon', 'Emerald', 'Orion', 'Cedar', 'Nova', 'Sapphire', 'Liberty', 'Silverline', 'Cardinal'
]
const TAXPAYER_INDUSTires = [
  'Logistics', 'Holdings', 'Enterprises', 'Solutions', 'Agriculture', 'Investments', 'Pharmaceuticals', 'Technologies', 'Properties', 'Ventures', 'Logistics Ltd', 'Consulting', 'Resources', 'Energy', 'Foods', 'Services', 'Systems', 'Manufacturing', 'Capital', 'Diagnostics'
]
const TAXPAYER_SUFFIXES = ['Ltd', 'Co.', 'Inc.', 'Group', 'PLC', 'Partners']
const STATUS_OPTIONS: Taxpayer['status'][] = ['Filed', 'Pending', 'Overdue']
const SEGMENTS: Taxpayer['segment'][] = ['Medium', 'Emerging']

function padNumber(value: number, length: number) {
  return String(value).padStart(length, '0')
}

function fileDateForStatus(status: Taxpayer['status'], index: number) {
  const month = status === 'Filed' ? 5 + (index % 3) : status === 'Pending' ? 3 + (index % 2) : 11 - (index % 5)
  const day = 5 + ((index * 7) % 21)
  const year = status === 'Overdue' ? 2025 : 2026
  return `${year}-${padNumber(month, 2)}-${padNumber(day, 2)}`
}

function chooseStatus(index: number, branchIndex: number) {
  const offset = (branchIndex * 3 + index) % 10
  if (offset < 5) return 'Filed'
  if (offset < 8) return 'Pending'
  return 'Overdue'
}

function createBranchTaxpayer(branch: { id: string; name: string; collected: number; target: number; taxpayerCount: number }, idx: number, globalIndex: number): Taxpayer {
  const prefix = TAXPAYER_PREFIXES[(globalIndex * 3) % TAXPAYER_PREFIXES.length]
  const industry = TAXPAYER_INDUSTires[(globalIndex * 5) % TAXPAYER_INDUSTires.length]
  const suffix = TAXPAYER_SUFFIXES[globalIndex % TAXPAYER_SUFFIXES.length]
  const name = `${prefix} ${industry} ${suffix}`
  const status = chooseStatus(idx, globalIndex)
  const segment = SEGMENTS[((globalIndex + idx) % SEGMENTS.length)]
  const baseRevenue = Math.max(8_000_000, Math.round(branch.collected / Math.max(1, branch.taxpayerCount) / 1_000_000) * 1_000_000)
  const revenue = status === 'Filed'
    ? Math.round(baseRevenue * (1 + ((idx % 4) * 0.18)))
    : status === 'Pending'
      ? Math.round(baseRevenue * 0.35)
      : 0
  const riskScore = status === 'Overdue'
    ? Math.min(95, 55 + ((idx * 3) % 36))
    : status === 'Pending'
      ? 30 + ((idx * 4) % 26)
      : Math.max(10, 8 + ((idx * 5) % 28))

  return {
    id: `TP${padNumber(100 + globalIndex, 3)}`,
    name,
    tin: `${padNumber(8_90000000 + ((globalIndex * 7) % 99000000), 8)}-${padNumber(1000 + (globalIndex % 9000), 4)}`,
    office: branch.name,
    segment,
    status,
    revenue,
    riskScore,
    lastFiled: fileDateForStatus(status, idx),
  }
}

type TaxOfficeBranch = {
  id: string
  name: string
  collected: number
  target: number
  taxpayerCount: number
}

function generateBranchTaxpayers(branchesByOffice: Record<string, TaxOfficeBranch[]>): Taxpayer[] {
  let globalIndex = 0
  return Object.values(branchesByOffice).flatMap((branches) =>
    branches.flatMap((branch, idx) => {
      const count = Math.min(branch.taxpayerCount, 48)
      const branchTaxpayers = Array.from({ length: count }, (_, localIndex) => {
        const taxpayer = createBranchTaxpayer(branch, localIndex, globalIndex)
        globalIndex += 1
        return taxpayer
      })
      return branchTaxpayers
    })
  )
}

export const FEEDBACK_ITEMS: FeedbackItem[] = [
  { id: 'F001', author: 'Adaeze Okonkwo', email: 'a.okonkwo@nrs.gov.ng', category: 'Data Quality', status: 'Open', message: 'VAT figures for Q1 appear inconsistent with ITAS records. Please review and reconcile the March figures.', date: '2026-06-28' },
  { id: 'F002', author: 'Emeka Nwachukwu', email: 'e.nwachukwu@nrs.gov.ng', category: 'Access Request', status: 'Pending', message: 'Requesting access to the Revenue Performance module for ETO Kano. My current role restricts this view.', date: '2026-06-27' },
  { id: 'F003', author: 'Fatima Al-Hassan', email: 'f.alhassan@nrs.gov.ng', category: 'System Issue', status: 'Open', message: 'Dashboard export feature fails silently when selecting date ranges beyond 12 months. No error message shown.', date: '2026-06-25' },
  { id: 'F004', author: 'Chidi Okafor', email: 'c.okafor@nrs.gov.ng', category: 'Recommendation', status: 'Pending', message: 'Would be very useful to add a taxpayer compliance heat-map by state on the menu overview page.', date: '2026-06-22' },
  { id: 'F005', author: 'Grace Amadi', email: 'g.amadi@nrs.gov.ng', category: 'Data Quality', status: 'Resolved', message: 'WHT remittance figures for May 2026 showed duplicate entries for PH region. Now resolved after re-sync.', date: '2026-06-18' },
]

export const NOTIFICATIONS: Notification[] = [
  { id: 'N001', title: 'Revenue Target Alert', message: 'ETO Abakaliki is at 38% of annual target. Immediate review required.', type: 'warning', time: '5 min ago', read: false, route: '/revenue-performance' },
  { id: 'N002', title: 'New Taxpayer Registered', message: 'IKEJA TECH VENTURES (TIN: 89012345-0008) registered under Emerging segment.', type: 'info', time: '1 hr ago', read: false, route: '/taxpayers' },
  { id: 'N003', title: 'Overdue Filing', message: 'GREENFIELD FARMS COOP has not filed for Q2 2026. Risk score: 78.', type: 'error', time: '2 hrs ago', read: false, route: '/taxpayers' },
  { id: 'N004', title: 'Monthly Report Ready', message: 'June 2026 consolidated revenue report is now available for download.', type: 'success', time: '3 hrs ago', read: true, route: '/revenue-analytics' },
  { id: 'N005', title: 'System Maintenance', message: 'Scheduled maintenance window: Saturday 2026-07-05, 02:00–04:00 WAT.', type: 'info', time: '1 day ago', read: true, route: '/feedback' },
]

export const REVENUE_PERFORMANCE_ROWS: RevenuePerformanceRow[] = [
  { office: 'ETO Lagos', target: 5007460000, collected: 3354998000, percent: 67, previousYear: 980000000, variance: 2374998000 },
  { office: 'ETO Abuja', target: 2700000000, collected: 1188000000, percent: 44, previousYear: 540000000, variance: -1512000000 },
  { office: 'ETO Port Harcourt', target: 1800000000, collected: 1044000000, percent: 58, previousYear: 450000000, variance: -756000000 },
  { office: 'ETO Enugu', target: 1200000000, collected: 624820000, percent: 52, previousYear: 120543210, variance: -575180000 },
  { office: 'ETO Abakaliki', target: 973816000, collected: 372463000, percent: 38, previousYear: 90011196, variance: -601353000 },
  { office: 'ETO Kano', target: 996000000, collected: 289000000, percent: 29, previousYear: 310000000, variance: -707000000 },
]

export const STOCK_TICKERS: StockTicker[] = [
  { symbol: 'DANGCEM', name: 'Dangote Cement', price: 285.40, change: 4.20, changePercent: 1.50, volume: '2.4M', sparkline: [270, 274, 271, 278, 276, 282, 280, 285] },
  { symbol: 'ZENITHBANK', name: 'Zenith Bank Plc', price: 37.85, change: -0.65, changePercent: -1.69, volume: '8.1M', sparkline: [39, 38.5, 38.8, 38.2, 37.9, 38.4, 38.1, 37.85] },
  { symbol: 'MTNN', name: 'MTN Nigeria Comm.', price: 214.00, change: 2.80, changePercent: 1.33, volume: '3.2M', sparkline: [207, 208, 210, 209, 211, 213, 212, 214] },
  { symbol: 'GTCO', name: 'Guaranty Trust Co.', price: 52.30, change: 1.10, changePercent: 2.15, volume: '5.6M', sparkline: [49, 49.5, 50.2, 50.8, 51.2, 51.5, 52, 52.3] },
  { symbol: 'SEPLAT', name: 'Seplat Energy Plc', price: 3450.00, change: -80.0, changePercent: -2.27, volume: '0.4M', sparkline: [3600, 3580, 3540, 3510, 3490, 3520, 3470, 3450] },
  { symbol: 'AIRTELAFRI', name: 'Airtel Africa Plc', price: 1210.00, change: 15.0, changePercent: 1.26, volume: '1.1M', sparkline: [1180, 1185, 1190, 1195, 1200, 1198, 1205, 1210] },
  { symbol: 'UBA', name: 'United Bank Africa', price: 26.40, change: -0.30, changePercent: -1.12, volume: '9.8M', sparkline: [27, 26.9, 26.8, 27.1, 26.7, 26.5, 26.6, 26.4] },
]

export const CHART_TIME_FILTERS = ['1D', '5D', '1M', '6M', 'YTD', '1Y', '5Y', 'Max']
export const CHART_TYPES = ['Line', 'Area', 'Candlestick', 'Mountain', 'Volume']

export interface TaxOfficeStats {
  id: string
  shortName: string
  fullName: string
  state: string
  target: number
  collected: number
  achievedPercent: number
  taxpayerCount: number
  filedCount: number
  overdueCount: number
  riskScore: number
  topTaxType: string
  ytdGrowth: number // % vs last year
  sparkline: number[]
  monthlyData: { month: string; collected: number; target: number }[]
  recentActivity: { date: string; event: string; type: 'success' | 'warning' | 'info' | 'error' }[]
}

const STATE_NAMES = [
  'Abia', 'Abuja', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo',
  'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos',
  'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers',
  'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
] as const

const ETO_OFFICE_ID_MAP: Record<string, string> = {
  abakaliki: 'ebonyi',
  enugu: 'enugu',
  lagos: 'lagos',
  abuja: 'abuja',
  kano: 'kano',
  ph: 'rivers',
}

export function getTaxOfficeIdForEto(etoId: string): string | undefined {
  return ETO_OFFICE_ID_MAP[etoId]
}

const TAX_TYPES = ['CIT', 'VAT', 'PAYE', 'WHT', 'Stamp Duty'] as const

function createSparkline(base: number) {
  return MONTHS.map((_, idx) => Math.round(base + idx * 2 + Math.sin(idx / 2) * 3))
}

/** Generate historical monthly data from 2022 to 2026 (current date: 2026-07-10) */
function createHistoricalMonthlyData(baseCollected: number, baseTarget: number) {
  const monthlyData: { month: string; collected: number; target: number }[] = []
  
  // Years 2022-2026
  const startYear = 2022
  const endYear = 2026
  const currentYear = 2026
  const currentMonth = 6 // July is index 6 (0-based), but we're in July so include up to July
  
  for (let year = startYear; year <= endYear; year++) {
    const endMon = year === currentYear ? currentMonth + 1 : 12
    
    for (let monthIdx = 0; monthIdx < endMon; monthIdx++) {
      const monthName = MONTHS[monthIdx]
      const monthStr = `${monthName} ${year}`
      
      // Growth trajectory: ~5% YoY from 2022 to 2026
      const yearsElapsed = year - startYear
      const growthFactor = Math.pow(1.05, yearsElapsed)
      
      // Seasonal variation: Q4 and Q1 stronger, Q2-Q3 moderate
      const seasonalFactor = (monthIdx < 3 || monthIdx >= 10) ? 1.15 : 
                            (monthIdx < 6) ? 0.95 : 0.98
      
      // Quarter-end surge (especially Mar, Jun, Sep, Dec)
      const qtrFactor = (monthIdx % 3 === 2) ? 1.12 : 1.0
      
      // Monthly variance (realistic fluctuations ±8%)
      const variance = 0.92 + (Math.sin(year * 7 + monthIdx * 13) * 0.08)
      
      // Calculate adjusted values
      const baseMthCollected = baseCollected / 12
      const baseMthTarget = baseTarget / 12
      
      const collected = Math.round(baseMthCollected * growthFactor * seasonalFactor * qtrFactor * variance)
      const target = Math.round(baseMthTarget * growthFactor * 1.08)
      
      monthlyData.push({
        month: monthStr,
        collected,
        target,
      })
    }
  }
  
  return monthlyData
}

function createMonthlyData(base: number, target: number) {
  return MONTHS.map((month, idx) => ({
    month,
    collected: idx < 7 ? Number((base * (0.82 + idx * 0.03 + (idx % 2) * 0.03)).toFixed(1)) : 0,
    target: Number(target.toFixed(1)),
  }))
}

function createRecentActivity(state: string, topTaxType: string, achievedPercent: number): { date: string; event: string; type: 'success' | 'warning' | 'info' | 'error' }[] {
  const severity: 'success' | 'warning' | 'error' = achievedPercent >= 60 ? 'success' : achievedPercent >= 40 ? 'warning' : 'error'
  return [
    { date: '2026-07-01', event: `${state} office recorded strong ${topTaxType} collections this month`, type: 'success' },
    { date: '2026-06-28', event: `${state} compliance drive issued updated notices to high-risk filers`, type: 'warning' },
    { date: '2026-06-20', event: `New taxpayer registrations completed under ${topTaxType}`, type: 'info' },
    { date: '2026-06-10', event: `${state} office performance review triggered ${severity} alerts`, type: severity },
  ]
}

export const TAX_OFFICES: TaxOfficeStats[] = STATE_NAMES.map((state, idx) => {
  const target = 520000000 + idx * 22000000
  const achievedPercent = Math.min(88, 28 + (idx % 6) * 10 + (idx % 4) * 3)
  const collected = Math.round(target * achievedPercent / 100)
  const taxpayerCount = 240 + idx * 14
  const filedCount = Math.min(taxpayerCount, Math.max(0, Math.round(taxpayerCount * (0.55 + ((idx % 5) * 0.06)))))
  const overdueCount = Math.max(0, taxpayerCount - filedCount)
  const riskScore = Math.min(85, Math.max(18, 28 + ((5 - (idx % 6)) * 6) - Math.floor(achievedPercent / 10)))
  const ytdGrowth = Number((Math.max(-20, Math.min(24, -16 + idx * 1.1))).toFixed(1))
  const topTaxType = TAX_TYPES[idx % TAX_TYPES.length]
  const baseSpark = Math.max(18, Math.round(collected / 90000000))
  const baseMonthly = Math.max(18, Math.round(target / 12 / 1.15))

  return {
    id: state.toLowerCase().replace(/\s+/g, '-'),
    shortName: state.replace(/\s+/g, '').slice(0, 3).toUpperCase(),
    fullName: `ETO ${state}`,
    state: `${state} State`,
    target,
    collected,
    achievedPercent,
    taxpayerCount,
    filedCount,
    overdueCount,
    riskScore,
    topTaxType,
    ytdGrowth,
    sparkline: createSparkline(baseSpark),
    monthlyData: createHistoricalMonthlyData(baseMonthly * 12, target),
    recentActivity: createRecentActivity(state, topTaxType, achievedPercent),
  }
})

/**
 * Generate smaller branch/office listings under each state office for demo purposes.
 * Each state will have 2-4 branches with lightweight metrics derived from the main office.
 */
export const TAX_OFFICE_BRANCHES: Record<string, TaxOfficeBranch[]> = TAX_OFFICES.reduce((acc, office) => {
  const branches = ['Central', 'North', 'South'].map((label, i) => {
    const factor = 0.28 + i * 0.18
    return {
      id: `${office.id}-${label.toLowerCase()}`,
      name: `${office.fullName} - ${label} Branch`,
      collected: Math.round(office.collected * factor),
      target: Math.round(office.target * (0.25 + i * 0.05)),
      taxpayerCount: Math.max(12, Math.round(office.taxpayerCount * (0.22 + i * 0.18))),
    }
  })
  acc[office.id] = branches
  return acc
}, {} as Record<string, TaxOfficeBranch[]>)

export const TAXPAYERS: Taxpayer[] = [
  ...BASE_TAXPAYERS,
  ...generateBranchTaxpayers(TAX_OFFICE_BRANCHES),
]

export const formatCurrency = (val: number, decimals = 0): string => {
  const absVal = Math.abs(val)
  const sign = val < 0 ? '-' : ''
  if (absVal >= 1_000_000_000) return `${sign}${(absVal / 1_000_000_000).toFixed(3)}b`
  if (absVal >= 1_000_000) return `${sign}${(absVal / 1_000_000).toFixed(3)}m`
  if (absVal >= 1_000) return `${sign}${(absVal / 1_000).toFixed(0)}k`
  return `${sign}${absVal.toFixed(decimals)}`
}

export const formatLargeNumber = (val: number): string => {
  return val.toLocaleString('en-NG')
}

