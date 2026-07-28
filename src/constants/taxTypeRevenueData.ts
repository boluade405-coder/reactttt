import type { TaxTypeDetail } from './data'

// Realistic Nigerian tax revenue data (YTD Jul 2026)
// Based on actual NRS/FIRS revenue proportions
const MONTHS = ['Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026', 'May 2026', 'Jun 2026', 'Jul 2026']

function generateMonthlyData(
  annualBase: number,
  growthRate: number
): { month: string; revenue: number }[] {
  const monthlyTarget = annualBase / 12
  return MONTHS.map((month, i) => {
    const monthlyGrowth = 1 + (growthRate * (i / 6))
    const seasonalFactor = i >= 2 && i <= 4 ? 0.92 : 1.08 // Q2 dip, Q3 recovery
    const variance = 0.95 + Math.sin(i * 0.8) * 0.05
    const revenue = Math.round(monthlyTarget * monthlyGrowth * seasonalFactor * variance / 100_000_000) * 100_000_000
    return { month, revenue }
  })
}

export const TAX_TYPE_REVENUE_DATA: TaxTypeDetail[] = [
  {
    name: 'CIT', label: 'Companies Income Tax',
    description: 'Corporate tax on company profits.',
    currentYear: 78.4, previousYear: 71.2,
    ytdRevenue: 2_456_000_000_000,
    monthRevenue: 362_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(4_200_000_000_000, 0.065),
    quarterRevenue: { Q1: 1_080_000_000_000, Q2: 1_014_000_000_000, Q3: 362_000_000_000, Q4: 0 }
  },
  {
    name: 'VAT', label: 'Value Added Tax',
    description: 'Tax on goods and services at point of sale.',
    currentYear: 72.1, previousYear: 65.8,
    ytdRevenue: 1_890_000_000_000,
    monthRevenue: 278_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(3_240_000_000_000, 0.058),
    quarterRevenue: { Q1: 832_000_000_000, Q2: 780_000_000_000, Q3: 278_000_000_000, Q4: 0 }
  },
  {
    name: 'PAYE', label: 'Pay As You Earn',
    description: 'Income tax withheld from employee salaries.',
    currentYear: 68.9, previousYear: 62.4,
    ytdRevenue: 1_420_000_000_000,
    monthRevenue: 210_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(2_440_000_000_000, 0.052),
    quarterRevenue: { Q1: 624_000_000_000, Q2: 586_000_000_000, Q3: 210_000_000_000, Q4: 0 }
  },
  {
    name: 'WHT', label: 'Withholding Tax',
    description: 'Tax deducted at source on specified payments.',
    currentYear: 64.2, previousYear: 58.1,
    ytdRevenue: 835_000_000_000,
    monthRevenue: 124_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(1_430_000_000_000, 0.048),
    quarterRevenue: { Q1: 367_000_000_000, Q2: 344_000_000_000, Q3: 124_000_000_000, Q4: 0 }
  },
  {
    name: 'EDT', label: 'Electronic Money Transfer Levy',
    description: 'Levy on electronic money transfers.',
    currentYear: 59.8, previousYear: 52.3,
    ytdRevenue: 645_000_000_000,
    monthRevenue: 96_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(1_100_000_000_000, 0.072),
    quarterRevenue: { Q1: 282_000_000_000, Q2: 267_000_000_000, Q3: 96_000_000_000, Q4: 0 }
  },
  {
    name: 'SD', label: 'Stamp Duties',
    description: 'Duty charged on legal documents and transactions.',
    currentYear: 55.6, previousYear: 48.9,
    ytdRevenue: 512_000_000_000,
    monthRevenue: 76_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(880_000_000_000, 0.055),
    quarterRevenue: { Q1: 225_000_000_000, Q2: 211_000_000_000, Q3: 76_000_000_000, Q4: 0 }
  },
  {
    name: 'PPT', label: 'Petroleum Profits Tax',
    description: 'Tax on profits earned from petroleum operations.',
    currentYear: 52.1, previousYear: 46.8,
    ytdRevenue: 478_000_000_000,
    monthRevenue: 70_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(820_000_000_000, 0.038),
    quarterRevenue: { Q1: 210_000_000_000, Q2: 198_000_000_000, Q3: 70_000_000_000, Q4: 0 }
  },
  {
    name: 'TET', label: 'Tertiary Education Tax',
    description: 'Tax to support tertiary education institutions.',
    currentYear: 48.3, previousYear: 42.6,
    ytdRevenue: 385_000_000_000,
    monthRevenue: 57_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(660_000_000_000, 0.062),
    quarterRevenue: { Q1: 169_000_000_000, Q2: 159_000_000_000, Q3: 57_000_000_000, Q4: 0 }
  },
  {
    name: 'CGT', label: 'Capital Gains Tax',
    description: 'Tax on profit from asset disposals.',
    currentYear: 44.7, previousYear: 39.2,
    ytdRevenue: 298_000_000_000,
    monthRevenue: 44_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(510_000_000_000, 0.045),
    quarterRevenue: { Q1: 131_000_000_000, Q2: 123_000_000_000, Q3: 44_000_000_000, Q4: 0 }
  },
  {
    name: 'HCT', label: 'Hydrocarbon Tax',
    description: 'Tax on hydrocarbon production and sales.',
    currentYear: 41.5, previousYear: 36.8,
    ytdRevenue: 256_000_000_000,
    monthRevenue: 38_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(440_000_000_000, 0.035),
    quarterRevenue: { Q1: 112_000_000_000, Q2: 106_000_000_000, Q3: 38_000_000_000, Q4: 0 }
  },
  {
    name: 'PIT', label: 'Personal Income Tax',
    description: 'Income tax for individuals.',
    currentYear: 38.9, previousYear: 33.5,
    ytdRevenue: 224_000_000_000,
    monthRevenue: 33_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(384_000_000_000, 0.050),
    quarterRevenue: { Q1: 98_000_000_000, Q2: 93_000_000_000, Q3: 33_000_000_000, Q4: 0 }
  },
  {
    name: 'WSD', label: 'Withholding Stamp Duty',
    description: 'Stamp duty withheld at source.',
    currentYear: 36.2, previousYear: 31.4,
    ytdRevenue: 196_000_000_000,
    monthRevenue: 29_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(336_000_000_000, 0.042),
    quarterRevenue: { Q1: 86_000_000_000, Q2: 81_000_000_000, Q3: 29_000_000_000, Q4: 0 }
  },
  {
    name: 'GAMING', label: 'Gaming Tax / Gaming Levy',
    description: 'Tax on gaming and betting revenue.',
    currentYear: 33.8, previousYear: 28.6,
    ytdRevenue: 172_000_000_000,
    monthRevenue: 26_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(295_000_000_000, 0.078),
    quarterRevenue: { Q1: 75_000_000_000, Q2: 71_000_000_000, Q3: 26_000_000_000, Q4: 0 }
  },
  {
    name: 'NITDEF', label: 'National IT Development Fund Levy',
    description: 'Levy on IT businesses for technology development.',
    currentYear: 31.5, previousYear: 26.8,
    ytdRevenue: 148_000_000_000,
    monthRevenue: 22_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(254_000_000_000, 0.060),
    quarterRevenue: { Q1: 65_000_000_000, Q2: 61_000_000_000, Q3: 22_000_000_000, Q4: 0 }
  },
  {
    name: 'NASENI', label: 'NASENI Levy',
    description: 'Levy to fund science and engineering infrastructure.',
    currentYear: 28.4, previousYear: 24.1,
    ytdRevenue: 126_000_000_000,
    monthRevenue: 19_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(216_000_000_000, 0.044),
    quarterRevenue: { Q1: 55_000_000_000, Q2: 52_000_000_000, Q3: 19_000_000_000, Q4: 0 }
  },
  {
    name: 'WVAT', label: 'Withholding VAT',
    description: 'VAT withheld at source on goods and services.',
    currentYear: 26.1, previousYear: 22.3,
    ytdRevenue: 108_000_000_000,
    monthRevenue: 16_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(185_000_000_000, 0.054),
    quarterRevenue: { Q1: 47_000_000_000, Q2: 45_000_000_000, Q3: 16_000_000_000, Q4: 0 }
  },
  {
    name: 'DEV', label: 'Development Levy',
    description: 'Levies collected for local development projects.',
    currentYear: 24.3, previousYear: 20.5,
    ytdRevenue: 92_000_000_000,
    monthRevenue: 14_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(158_000_000_000, 0.040),
    quarterRevenue: { Q1: 40_000_000_000, Q2: 38_000_000_000, Q3: 14_000_000_000, Q4: 0 }
  },
  {
    name: 'SGB', label: 'Sugar-Sweetened Beverage Tax',
    description: 'Tax on sugar-sweetened beverages.',
    currentYear: 22.6, previousYear: 18.9,
    ytdRevenue: 78_000_000_000,
    monthRevenue: 12_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(134_000_000_000, 0.068),
    quarterRevenue: { Q1: 34_000_000_000, Q2: 32_000_000_000, Q3: 12_000_000_000, Q4: 0 }
  },
  {
    name: 'EMTL', label: 'Electronic Money Transfer Levy',
    description: 'Secondary levy on electronic money transfers.',
    currentYear: 20.8, previousYear: 17.2,
    ytdRevenue: 68_000_000_000,
    monthRevenue: 10_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(117_000_000_000, 0.070),
    quarterRevenue: { Q1: 30_000_000_000, Q2: 28_000_000_000, Q3: 10_000_000_000, Q4: 0 }
  },
  {
    name: 'AMP', label: 'Approved Manufacturer Programme',
    description: 'Special levy program for approved manufacturers.',
    currentYear: 19.2, previousYear: 15.8,
    ytdRevenue: 58_000_000_000,
    monthRevenue: 9_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(100_000_000_000, 0.046),
    quarterRevenue: { Q1: 25_000_000_000, Q2: 24_000_000_000, Q3: 9_000_000_000, Q4: 0 }
  },
  {
    name: 'VASP', label: 'Virtual Asset Service Provider Tax',
    description: 'Tax and registration fee for virtual asset service providers.',
    currentYear: 17.5, previousYear: 13.4,
    ytdRevenue: 48_000_000_000,
    monthRevenue: 7_500_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(82_000_000_000, 0.085),
    quarterRevenue: { Q1: 21_000_000_000, Q2: 19_500_000_000, Q3: 7_500_000_000, Q4: 0 }
  },
  {
    name: 'PRM', label: 'Payment Reference Management',
    description: 'Fee for managed payment reference services.',
    currentYear: 16.1, previousYear: 12.8,
    ytdRevenue: 42_000_000_000,
    monthRevenue: 6_500_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(72_000_000_000, 0.056),
    quarterRevenue: { Q1: 18_500_000_000, Q2: 17_000_000_000, Q3: 6_500_000_000, Q4: 0 }
  },
  {
    name: 'RYM', label: 'Rent Yield Monitoring',
    description: 'Monitoring levy on rental income yield.',
    currentYear: 14.8, previousYear: 11.5,
    ytdRevenue: 36_000_000_000,
    monthRevenue: 5_500_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(62_000_000_000, 0.048),
    quarterRevenue: { Q1: 16_000_000_000, Q2: 14_500_000_000, Q3: 5_500_000_000, Q4: 0 }
  },
  {
    name: 'RYP', label: 'Rent Yield Payment',
    description: 'Payment due on rental income yield.',
    currentYear: 13.2, previousYear: 10.1,
    ytdRevenue: 30_000_000_000,
    monthRevenue: 4_600_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(52_000_000_000, 0.044),
    quarterRevenue: { Q1: 13_200_000_000, Q2: 12_200_000_000, Q3: 4_600_000_000, Q4: 0 }
  },
  {
    name: 'FEF', label: 'Federal Education Fund',
    description: 'Fund for federal education projects.',
    currentYear: 11.9, previousYear: 8.8,
    ytdRevenue: 25_000_000_000,
    monthRevenue: 3_800_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(43_000_000_000, 0.058),
    quarterRevenue: { Q1: 11_000_000_000, Q2: 10_200_000_000, Q3: 3_800_000_000, Q4: 0 }
  },
  {
    name: 'CBCR', label: 'Country-by-Country Reporting',
    description: 'Reporting levy for cross-border corporate tax compliance.',
    currentYear: 10.8, previousYear: 7.6,
    ytdRevenue: 21_000_000_000,
    monthRevenue: 3_200_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(36_000_000_000, 0.052),
    quarterRevenue: { Q1: 9_200_000_000, Q2: 8_600_000_000, Q3: 3_200_000_000, Q4: 0 }
  },
  {
    name: 'TP', label: 'Transfer Pricing',
    description: 'Tax compliance for related-party pricing transactions.',
    currentYear: 9.6, previousYear: 6.5,
    ytdRevenue: 18_000_000_000,
    monthRevenue: 2_800_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(31_000_000_000, 0.050),
    quarterRevenue: { Q1: 7_900_000_000, Q2: 7_300_000_000, Q3: 2_800_000_000, Q4: 0 }
  },
  {
    name: 'FSL', label: 'Financial Statements Levy',
    description: 'Levy for submission of financial statements.',
    currentYear: 8.4, previousYear: 5.5,
    ytdRevenue: 15_000_000_000,
    monthRevenue: 2_300_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(26_000_000_000, 0.048),
    quarterRevenue: { Q1: 6_600_000_000, Q2: 6_100_000_000, Q3: 2_300_000_000, Q4: 0 }
  },
  {
    name: 'IDL', label: 'Information Disclosure Levy',
    description: 'Levy for business information disclosure requirements.',
    currentYear: 7.2, previousYear: 4.6,
    ytdRevenue: 12_500_000_000,
    monthRevenue: 1_900_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(21_500_000_000, 0.054),
    quarterRevenue: { Q1: 5_500_000_000, Q2: 5_100_000_000, Q3: 1_900_000_000, Q4: 0 }
  },
  {
    name: 'ETRSD', label: 'Electronic Tax Receipt Stamp Duty',
    description: 'Stamp duty on electronic tax receipt issuance.',
    currentYear: 6.1, previousYear: 3.8,
    ytdRevenue: 10_000_000_000,
    monthRevenue: 1_500_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(17_000_000_000, 0.062),
    quarterRevenue: { Q1: 4_400_000_000, Q2: 4_100_000_000, Q3: 1_500_000_000, Q4: 0 }
  },
  {
    name: 'SMM', label: 'Small & Medium Manufacturers',
    description: 'Tax category for small and medium manufacturers.',
    currentYear: 5.3, previousYear: 3.2,
    ytdRevenue: 8_000_000_000,
    monthRevenue: 1_200_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(13_700_000_000, 0.056),
    quarterRevenue: { Q1: 3_500_000_000, Q2: 3_300_000_000, Q3: 1_200_000_000, Q4: 0 }
  },
  {
    name: 'CTR', label: 'Companies Tax Return',
    description: 'Return filing tax for companies.',
    currentYear: 4.5, previousYear: 2.6,
    ytdRevenue: 6_500_000_000,
    monthRevenue: 1_000_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(11_000_000_000, 0.050),
    quarterRevenue: { Q1: 2_900_000_000, Q2: 2_600_000_000, Q3: 1_000_000_000, Q4: 0 }
  },
  {
    name: 'ESTIMATE_PPT', label: 'Estimated Petroleum Profits Tax',
    description: 'Estimated petroleum profits tax payable in advance.',
    currentYear: 3.8, previousYear: 2.1,
    ytdRevenue: 5_200_000_000,
    monthRevenue: 800_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(9_000_000_000, 0.036),
    quarterRevenue: { Q1: 2_300_000_000, Q2: 2_100_000_000, Q3: 800_000_000, Q4: 0 }
  },
  {
    name: 'ESTIMATE_HCT', label: 'Estimated Hydrocarbon Tax',
    description: 'Estimated hydrocarbon tax payable in advance.',
    currentYear: 3.1, previousYear: 1.7,
    ytdRevenue: 3_800_000_000,
    monthRevenue: 600_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(6_500_000_000, 0.034),
    quarterRevenue: { Q1: 1_700_000_000, Q2: 1_500_000_000, Q3: 600_000_000, Q4: 0 }
  },
  {
    name: 'ASI', label: 'Automatic Exchange of Information',
    description: 'Automatic sharing of information for tax transparency.',
    currentYear: 2.4, previousYear: 1.2,
    ytdRevenue: 2_400_000_000,
    monthRevenue: 380_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(4_100_000_000, 0.060),
    quarterRevenue: { Q1: 1_050_000_000, Q2: 970_000_000, Q3: 380_000_000, Q4: 0 }
  },
  {
    name: 'GFP', label: 'Government Fiscal Portal',
    description: 'Portal fee for government fiscal reporting.',
    currentYear: 1.6, previousYear: 0.8,
    ytdRevenue: 1_200_000_000,
    monthRevenue: 190_000_000,
    selectedMonth: 'Jul 2026',
    monthlyData: generateMonthlyData(2_100_000_000, 0.055),
    quarterRevenue: { Q1: 530_000_000, Q2: 480_000_000, Q3: 190_000_000, Q4: 0 }
  },
]