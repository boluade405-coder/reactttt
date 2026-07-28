import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Chart from 'react-apexcharts'
import type { ApexOptions } from 'apexcharts'
import { TAX_TYPE_DETAILS, TaxTypeDetail, TAX_OFFICES } from '../constants/data'
import { useLocation } from 'react-router-dom'
import { formatCurrency } from '../constants/data'
import { useLoading } from '../hooks/useLoading'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card'
import { Input } from '../components/ui/input'
import IAChatInput from '../components/ui/IAChatInput'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '../components/ui/dropdown-menu'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import SkeletonCard, { SkeletonBlock } from '../components/features/SkeletonCard'

const QUARTER_COLORS = ['#8B1A1A', '#2563EB', '#16A34A', '#F59E0B']

export default function TaxTypeDetailPage() {
  const [search, setSearch] = useState('')
  const [mounted, setMounted] = useState(false)
  const [isSwitching, setIsSwitching] = useState(false)
  const loading = useLoading(600)
  const { taxType } = useParams<{ taxType: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const typeKey = taxType?.toUpperCase() ?? 'CIT'
  const previousTypeKeyRef = useRef(typeKey)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (previousTypeKeyRef.current && previousTypeKeyRef.current !== typeKey) {
      setIsSwitching(true)
      const timer = window.setTimeout(() => setIsSwitching(false), 450)
      previousTypeKeyRef.current = typeKey
      return () => window.clearTimeout(timer)
    }

    previousTypeKeyRef.current = typeKey
  }, [typeKey])
  const detail = useMemo<TaxTypeDetail>(() => {
    return TAX_TYPE_DETAILS.find((item) => item.name.toUpperCase() === typeKey) ?? TAX_TYPE_DETAILS[0]
  }, [typeKey])

  // If an office id is passed as a query param, show office-specific highlight
  const officeParam = new URLSearchParams(location.search).get('office')
  const officeContext = officeParam ? TAX_OFFICES.find(o => o.id === officeParam) : undefined

  const categories = detail.monthlyData.map((item) => item.month.replace(' 2026', ''))
  const cumulative = detail.monthlyData.reduce<number[]>((acc, item, index) => {
    const previous = acc[index - 1] ?? 0
    acc.push(previous + item.revenue)
    return acc
  }, [])
  const monthSeries = detail.monthlyData.map((item) => item.month === detail.selectedMonth ? item.revenue : 0)

  const chartSeries = useMemo(() => [
    { name: 'YTD Revenue', type: 'area', data: cumulative.map((value) => Number((value / 1_000_000).toFixed(1))) },
    { name: detail.selectedMonth, type: 'column', data: monthSeries.map((value) => Number((value / 1_000_000).toFixed(1))) },
  ], [cumulative, detail.selectedMonth, monthSeries])

  const chartOptions = useMemo<ApexOptions>(() => ({
    chart: {
      type: 'line',
      stacked: false,
      toolbar: { show: true },
      zoom: { enabled: true },
    },
    stroke: {
      width: [3, 0],
      curve: 'smooth',
    },
    plotOptions: {
      bar: {
        columnWidth: '55%',
        borderRadius: 8,
      },
    },
    colors: ['#8B1A1A', '#2563EB'],
    fill: {
      opacity: [0.25, 1],
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories,
      labels: {
        style: { fontSize: '12px' },
      },
    },
    yaxis: {
      title: { text: 'Revenue (₦m)' },
      labels: {
        formatter: (value) => `₦${value}`,
      },
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (value) => `₦${value}m`,
      },
    },
    legend: {
      position: 'top',
      horizontalAlign: 'left',
    },
    grid: {
      borderColor: '#e5e7eb',
    },
  }), [categories])

  const pieData = [
    { name: 'Q1', value: detail.quarterRevenue.Q1 },
    { name: 'Q2', value: detail.quarterRevenue.Q2 },
    { name: 'Q3', value: detail.quarterRevenue.Q3 },
    { name: 'Q4', value: detail.quarterRevenue.Q4 },
  ]

  const quarterTotal = pieData.reduce((s, p) => s + p.value, 0) || 1

  const normalize = (value: string) => value.toLowerCase().trim()

  const semanticScore = (item: TaxTypeDetail, query: string) => {
    if (!query) return 1
    const text = `${item.name} ${item.label} ${item.description}`.toLowerCase()
    if (text === query) return 100
    if (text.startsWith(query)) return 80
    if (item.name.toLowerCase() === query) return 90
    if (item.label.toLowerCase().includes(query)) return 70
    if (item.description.toLowerCase().includes(query)) return 50
    if (query.split(' ').every((token) => text.includes(token))) return 40
    return 0
  }

  const filteredTaxTypes = useMemo(() => {
    const query = normalize(search)
    return TAX_TYPE_DETAILS
      .map((item) => ({ item, score: semanticScore(item, query) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ item }) => item)
  }, [search])

  const handleTaxTypeSelect = (itemName: string) => {
    if (itemName === detail.name) return
    setSearch('')
    setIsSwitching(true)
    navigate(`/tax-type/${encodeURIComponent(itemName)}`)
  }

  const menuItems = filteredTaxTypes.map((item) => {
    const active = item.name === detail.name
    return (
      <DropdownMenuItem
        key={item.name}
        onSelect={() => handleTaxTypeSelect(item.name)}
        className={active ? 'bg-[#8B1A1A] text-white' : ''}
      >
        <div className="flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-700">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                <path d="M4 6h16" />
                <path d="M8 6v12" />
                <path d="M16 6v12" />
                <path d="M6 18h12" />
                <path d="M7 6c0 1.5 1 2 2 2h6c1 0 2-.5 2-2" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold">{item.name}</p>
              <p className="truncate text-[10px] text-gray-500">{item.label}</p>
            </div>
          </div>
          {active ? (
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/15 text-white text-[9px]">✓</span>
          ) : null}
        </div>
      </DropdownMenuItem>
    )
  })

  const showLoading = loading || isSwitching

  if (showLoading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="skeleton h-4 w-36 rounded" />
            <div className="skeleton h-8 w-64 rounded mt-2" />
            <div className="skeleton h-3 w-80 rounded mt-2" />
          </div>
          <div className="skeleton h-10 w-24 rounded" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
          <SkeletonCard />
          <div className="space-y-4">
            <SkeletonCard />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-6 transition-all duration-700 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
      <div className="revenue-hero-card overflow-hidden rounded-[30px] p-5 shadow-[0_20px_60px_-20px_rgba(139,26,26,0.22)] sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-red-50/90 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-white" />
              Tax type detail
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{detail.label}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-red-50/85">{detail.description}</p>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/15 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white/20"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Back
          </button>
        </div>
      </div>

      {officeContext && (
        <div className="mt-4 nrs-card p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-gray-500">Office Context</p>
              <h3 className="text-lg font-semibold text-gray-900">{officeContext.fullName}</h3>
              <p className="text-xs text-gray-400">Top tax type at this office: <span className="font-semibold">{officeContext.topTaxType}</span></p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">₦{formatCurrency(officeContext.collected)}</p>
              <p className="text-xs text-gray-400">{officeContext.taxpayerCount} taxpayers</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        <Card className="overflow-hidden border-0 shadow-[0_25px_80px_-25px_rgba(15,23,42,0.2)]">
          <div className="h-1.5 bg-gradient-to-r from-[#8B1A1A] via-[#dc2626] to-amber-500" />
          <CardHeader className="pb-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <CardTitle className="text-xl text-gray-900">{detail.name}</CardTitle>
                  <CardDescription>Year-to-date and month performance for selected tax type</CardDescription>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    className="inline-flex min-w-[7.5rem] max-w-[12rem] items-center justify-between rounded-full border border-gray-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition duration-300 hover:border-[#8B1A1A] hover:bg-red-50 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#8B1A1A]/30"
                  >
                    <span className="truncate">{detail.name}</span>
                    <svg
                      className="ml-2 h-3.5 w-3.5 shrink-0 text-gray-500"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent sideOffset={6} align="start" className="w-[16rem] max-h-[18rem] overflow-y-auto p-2">
                    <div className="space-y-2 text-xs">
                      <IAChatInput
                        value={search}
                        onChange={(e) => setSearch((e.target as HTMLInputElement).value)}
                        placeholder="Search tax types..."
                        inputClassName="w-full rounded-xl border border-gray-200 bg-white px-2.5 py-1.5 text-xs placeholder:text-gray-400 focus:border-[#8B1A1A] focus:ring-2 focus:ring-[#8B1A1A]/10"
                      />

                      {filteredTaxTypes.length === 0 ? (
                        <div className="p-2 text-xs text-gray-500">No tax types match your search.</div>
                      ) : (
                        menuItems
                      )}
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
             
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="group rounded-[24px] border border-gray-200 bg-gradient-to-br from-[#8B1A1A]/10 to-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gray-500">YTD revenue</p>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{formatCurrency(detail.ytdRevenue)}</p>
                <p className="mt-1 text-xs text-gray-500">Jan–Jul 2026 · cumulative performance</p>
              </div>
              <div className="group rounded-[24px] border border-gray-200 bg-gradient-to-br from-amber-50 to-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gray-500">Selected month</p>
                <p className="mt-2 text-3xl font-semibold text-gray-900">{formatCurrency(detail.monthRevenue)}</p>
                <p className="mt-1 text-xs text-gray-500">{detail.selectedMonth} · monthly snapshot</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
              <div className="rounded-[24px] border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:shadow-md">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-700">Revenue trend</p>
                    <p className="mt-1 text-xs text-gray-400">Smoothed view of cumulative growth across the year</p>
                  </div>
                  <span className="rounded-full border border-[#8B1A1A]/10 bg-[#8B1A1A]/5 px-3 py-1 text-[11px] font-medium text-[#8B1A1A]">
                    Interactive chart
                  </span>
                </div>
                <Chart options={chartOptions} series={chartSeries} type="line" height={360} />
              </div>
              <div className="rounded-[24px] border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:shadow-md">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-700">Revenue split by quarter</p>
                    <p className="mt-1 text-xs text-gray-400">Balanced view of collection mix</p>
                  </div>
                  <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-[11px] font-medium text-gray-500">
                    Quarterly mix
                  </span>
                </div>
                <div className="h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={95} innerRadius={55} paddingAngle={4}>
                        {pieData.map((entry, index) => (
                          <Cell key={entry.name} fill={QUARTER_COLORS[index % QUARTER_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => `${formatCurrency(value)}`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-3 text-sm text-gray-600">
                  {pieData.map((slice, index) => {
                    const pct = Math.round((slice.value / quarterTotal) * 100)
                    return (
                      <div key={slice.name} className="flex items-center justify-between gap-3 rounded-2xl bg-gray-50/70 px-3 py-2">
                        <div className="flex items-center gap-3 w-full">
                          <div className="flex items-center gap-2 w-28">
                            <span className="inline-flex h-3.5 w-3.5 rounded-full" style={{ background: QUARTER_COLORS[index] }} />
                            <span className="font-semibold text-gray-800">{slice.name}</span>
                          </div>
                          <div className="flex-1">
                            <div className="w-full overflow-hidden rounded-full bg-gray-200 h-2">
                              <div className="h-full rounded-full" style={{ width: `${pct}%`, background: QUARTER_COLORS[index] }} />
                            </div>
                          </div>
                        </div>
                        <div className="w-32 text-right">
                          <div className="text-gray-700">{formatCurrency(slice.value)}</div>
                          <div className="text-xs text-gray-400">{pct}%</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
