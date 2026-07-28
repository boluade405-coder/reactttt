import React, { useEffect, useMemo, useState } from 'react'
import type Highcharts from 'highcharts'
import { useNavigate } from 'react-router-dom'
import LazyHighchartsReact from '../components/features/LazyHighchartsReact'

import { Button } from '../components/ui/button'
import KPIcardBg from '../assets/KPIcard.png'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui/card'
import {
  MONTHLY_REVENUE,
  TAX_TYPE_DETAILS,
  TOP_TAX_TYPES,
  formatCurrency,
  formatLargeNumber,
} from '../constants/data'

const CHART_COLORS = ['#8B1A1A', '#FB923C', '#2563EB', '#10B981', '#8B5CF6', '#0EA5E9', '#F97316', '#E11D48', '#0F766E', '#9333EA']

export default function HomePage() {
  const navigate = useNavigate()
  const [isLive, setIsLive] = useState(false)
  const [showMonthly, setShowMonthly] = useState(false)

  useEffect(() => {
    if (isLive) {
      const timer = window.setTimeout(() => setShowMonthly(true), 220)
      return () => window.clearTimeout(timer)
    }
    setShowMonthly(false)
  }, [isLive])

  const revenueSeries = useMemo(() => MONTHLY_REVENUE.slice(0, 7), [])
  const revenueCategories = revenueSeries.map((item) => item.month)
  const revenueData = revenueSeries.map((item) => item.revenue)
  const targetData = revenueSeries.map((item) => item.target)

  const topTaxTypes = useMemo(
    () =>
      TAX_TYPE_DETAILS.slice()
        .sort((a, b) => b.currentYear - a.currentYear)
        .slice(0, 10),
    [],
  )

  const totalYTDCollection = useMemo(
    () => revenueSeries.reduce((sum, item) => sum + item.revenue, 0),
    [revenueSeries],
  )
  const totalYTDTarget = useMemo(
    () => revenueSeries.reduce((sum, item) => sum + item.target, 0),
    [revenueSeries],
  )
  const ytdPercent = Math.round((totalYTDTarget ? totalYTDCollection / totalYTDTarget : 0) * 100)
  const lastUpdated = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  const topTaxTypeCategories = topTaxTypes.map((type) => type.name)
  const currentYearData = topTaxTypes.map((type) => type.currentYear)
  const previousYearData = topTaxTypes.map((type) => type.previousYear)

  const pieData = useMemo(
    () =>
      TOP_TAX_TYPES.map((tax, index) => ({
        name: tax.name,
        y: tax.currentYear,
        color: CHART_COLORS[index % CHART_COLORS.length],
      })),
    [],
  )

  const dualAxisOptions: Highcharts.Options = {
    chart: {
      zoomType: 'x',
      backgroundColor: 'transparent',
    },
    title: {
      text: 'Monthly Collections vs Target',
      style: { color: '#111827', fontWeight: '700' },
    },
    xAxis: {
      categories: revenueCategories,
      crosshair: true,
      labels: { style: { color: '#475569' } },
    },
    yAxis: [
      {
        title: { text: 'Collections (₦m)', style: { color: '#8B1A1A' } },
        labels: { style: { color: '#8B1A1A' } },
      },
      {
        title: { text: 'Target (₦m)', style: { color: '#2563EB' } },
        labels: { style: { color: '#2563EB' } },
        opposite: true,
      },
    ],
    tooltip: {
      shared: true,
      backgroundColor: '#ffffff',
      borderColor: '#e2e8f0',
      borderRadius: 10,
      shadow: false,
      style: { color: '#0f172a' },
    },
    plotOptions: {
      column: { borderRadius: 6, pointPadding: 0.15, groupPadding: 0.1 },
      line: { marker: { enabled: true, radius: 4 } },
    },
    series: [
      {
        type: 'column',
        name: 'Target',
        data: targetData,
        color: '#2563EB',
        yAxis: 1,
        borderRadius: 8,
      },
      {
        type: 'line',
        name: 'Collected',
        data: revenueData,
        color: '#8B1A1A',
        marker: { symbol: 'circle' },
      },
    ],
    credits: { enabled: false },
  }

  const pieOptions: Highcharts.Options = {
    chart: {
      type: 'pie',
      options3d: { enabled: true, alpha: 45, beta: 0 },
      backgroundColor: 'transparent',
    },
    title: {
      text: 'Share by Top Tax Type',
      style: { color: '#111827', fontWeight: '700' },
    },
    tooltip: {
      pointFormat: '<b>{point.percentage:.1f}%</b> of total<br/>Revenue: <b>₦{point.y}</b>',
      backgroundColor: '#ffffff',
      borderColor: '#e2e8f0',
      borderRadius: 10,
      shadow: false,
      style: { color: '#111827' },
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        depth: 45,
        dataLabels: { enabled: true, format: '{point.name}: {point.percentage:.1f}%', style: { color: '#334155' } },
      },
    },
    series: [
      {
        type: 'pie',
        name: 'Revenue Share',
        data: pieData,
      },
    ],
    credits: { enabled: false },
  }

  const stackedOptions: Highcharts.Options = {
    chart: { type: 'column', backgroundColor: 'transparent' },
    title: { text: 'Top 10 Tax Types Stacked Revenue', style: { color: '#111827', fontWeight: '700' } },
    xAxis: {
      categories: topTaxTypeCategories,
      labels: { rotation: -20, style: { color: '#475569', fontSize: '11px' } },
      crosshair: true,
    },
    yAxis: {
      min: 0,
      title: { text: 'Revenue (₦m)', style: { color: '#111827' } },
      labels: { style: { color: '#111827' } },
    },
    tooltip: {
      shared: true,
      backgroundColor: '#ffffff',
      borderColor: '#e2e8f0',
      borderRadius: 10,
      shadow: false,
      pointFormat: '<span style="color:{point.color}">●</span> {series.name}: <b>₦{point.y}</b><br/>',
    },
    plotOptions: {
      column: {
        stacking: 'normal',
        borderRadius: 6,
        dataLabels: { enabled: false },
      },
    },
    series: [
      {
        type: 'column',
        name: 'Previous Year',
        data: previousYearData,
        color: '#60A5FA',
      },
      {
        type: 'column',
        name: 'Current Year',
        data: currentYearData,
        color: '#8B1A1A',
      },
    ],
    credits: { enabled: false },
  }

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-slate-200 bg-white p-4">
        <div className="mb-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#8B1A1A]/80">Revenue Performance</p>
          <h2 className="mt-2 text-3xl font-semibold text-[#8B1A1A]">Revenue Performance</h2>
        </div>
        <div className="cards grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="card home-card-hover card-theme card-theme-red h-full min-h-[180px] rounded-[30px] border overflow-hidden" style={{ backgroundImage: `url(${KPIcardBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="relative z-10 flex h-full flex-col justify-between px-4 py-5">
              <div className="space-y-1 text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#8B1A1A]/80">Total Collection</p>
                <p className="text-xl font-semibold text-[#8B1A1A]">₦{formatLargeNumber(totalYTDCollection * 1_000_000)}</p>
              </div>
              <div className="space-y-1.5">
                <div className="w-full rounded-full bg-red-100/70 p-1">
                  <div className="h-2 rounded-full bg-[#8B1A1A] transition-all" style={{ width: `${ytdPercent}%` }} />
                </div>
                <p className="text-[11px] font-semibold text-[#8B1A1A]">YTD Progress: {ytdPercent}%</p>
                <p className="text-[10px] text-slate-600">Last updated: {lastUpdated}</p>
              </div>
            </div>
          </div>
          <div className="card home-card-hover card-theme card-theme-black h-full min-h-[180px] rounded-[30px] border text-white overflow-hidden" style={{ backgroundImage: `url(${KPIcardBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="relative z-10 flex h-full flex-col justify-between px-4 py-5">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/70">Revenue KPI</p>
                <p className="text-xl font-semibold">Performance</p>
              </div>
              <div className="space-y-1.5">
                <div className="w-full rounded-full bg-white/20 p-1">
                  <div className="h-2 rounded-full bg-[#FFAAAA] transition-all" style={{ width: `${ytdPercent}%` }} />
                </div>
                <p className="text-[11px] text-white/80">YTD Progress: {ytdPercent}%</p>
                <p className="text-[10px] text-white/60">Last updated: {lastUpdated}</p>
              </div>
            </div>
          </div>
          <div className="card home-card-hover card-theme card-theme-white h-full min-h-[180px] rounded-[30px] border text-slate-900 overflow-hidden" style={{ backgroundImage: `url(${KPIcardBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="relative z-10 flex h-full flex-col justify-between px-4 py-5">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Summary</p>
                <p className="text-xl font-semibold">Insights</p>
              </div>
              <div className="space-y-1.5">
                <div className="w-full rounded-full bg-slate-200 p-1">
                  <div className="h-2 rounded-full bg-[#8B1A1A] transition-all" style={{ width: `${ytdPercent}%` }} />
                </div>
                <p className="text-[11px] text-slate-600">YTD Progress: {ytdPercent}%</p>
                <p className="text-[10px] text-slate-500">Last updated: {lastUpdated}</p>
              </div>
            </div>
          </div>
          <div className="card home-card-hover card-theme card-theme-slate h-full min-h-[180px] rounded-[30px] border text-slate-900 overflow-hidden" style={{ backgroundImage: `url(${KPIcardBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="relative z-10 flex h-full flex-col justify-between px-4 py-5">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Actions</p>
                <p className="text-xl font-semibold">Quick view</p>
              </div>
              <div className="space-y-1.5">
                <div className="w-full rounded-full bg-slate-300 p-1">
                  <div className="h-2 rounded-full bg-[#8B1A1A] transition-all" style={{ width: `${ytdPercent}%` }} />
                </div>
                <p className="text-[11px] text-slate-600">YTD Progress: {ytdPercent}%</p>
                <p className="text-[10px] text-slate-500">Last updated: {lastUpdated}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Card className="border border-slate-200 bg-white">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-slate-400">Revenue Performance</p>
              <CardTitle className="text-3xl">Welcome to the Dashboard</CardTitle>
              <CardDescription>
                Default landing interface for fast revenue insights, collections and tax-type performance.
              </CardDescription>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-sm">
              <p className="font-semibold text-slate-900">Active Planning</p>
              <p className="text-xs text-slate-500">Monthly execution, collections & forecast</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 lg:grid-cols-[1.5fr_0.9fr]">
          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Launch monthly performance</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <div>
                  <p className="text-2xl font-semibold text-slate-900">Ready to play the latest performance deck</p>
                  <p className="mt-2 text-sm text-slate-500">
                    Tap play to reveal month-by-month collection momentum and threshold progress.
                  </p>
                </div>
                <Button variant="secondary" onClick={() => setIsLive((value) => !value)}>
                  {isLive ? 'Reset' : 'Play Performance'}
                </Button>
              </div>
              {isLive && (
                <div className={`mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 ${showMonthly ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Monthly Performance</p>
                      <p className="mt-1 text-lg font-semibold text-slate-900">July 2026 momentum is ahead of forecast</p>
                    </div>
                    <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700">
                      {revenueSeries[revenueSeries.length - 1].month} Collections up 14% from plan
                    </div>
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Revenue</p>
                      <p className="mt-2 text-2xl font-semibold text-[#8B1A1A]">₦{formatLargeNumber(revenueSeries[revenueSeries.length - 1].revenue * 1_000_000)}</p>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Target</p>
                      <p className="mt-2 text-2xl font-semibold text-[#2563EB]">₦{formatLargeNumber(revenueSeries[revenueSeries.length - 1].target * 1_000_000)}</p>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Achievement</p>
                      <p className="mt-2 text-2xl font-semibold text-[#047857]">{Math.round((revenueSeries[revenueSeries.length - 1].revenue / revenueSeries[revenueSeries.length - 1].target) * 100)}%</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Revenue summary</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">YTD Collections</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">₦{formatLargeNumber(revenueSeries.reduce((sum, item) => sum + item.revenue, 0) * 1_000_000)}</p>
              </div>
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">YTD Target</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">₦{formatLargeNumber(revenueSeries.reduce((sum, item) => sum + item.target, 0) * 1_000_000)}</p>
              </div>
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Average achievement</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">{Math.round((revenueSeries.reduce((sum, item) => sum + item.revenue / item.target, 0) / revenueSeries.length) * 100)}%</p>
              </div>
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Top type</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">{TOP_TAX_TYPES[0]?.name}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.9fr]">
        <Card className="border border-slate-200 bg-white">
          <CardHeader className="pb-4">
            <CardTitle>Dual-Axis Trend</CardTitle>
            <CardDescription>Monthly collections and target comparison.</CardDescription>
          </CardHeader>
          <CardContent>
            <LazyHighchartsReact options={dualAxisOptions} />
          </CardContent>
        </Card>

        <Card className="border border-slate-200 bg-white">
          <CardHeader className="pb-4">
            <CardTitle>3D Revenue Share</CardTitle>
            <CardDescription>Primary tax-type revenue distribution.</CardDescription>
          </CardHeader>
          <CardContent>
            <LazyHighchartsReact options={pieOptions} />
          </CardContent>
        </Card>
      </div>

      <Card className="border border-slate-200 bg-white">
        <CardHeader className="pb-4">
          <CardTitle>Top 10 Tax Type Stacked Bar</CardTitle>
          <CardDescription>Compare current and previous year revenue by tax type.</CardDescription>
        </CardHeader>
        <CardContent>
          <LazyHighchartsReact options={stackedOptions} />
        </CardContent>
      </Card>

    </div>
  )
}