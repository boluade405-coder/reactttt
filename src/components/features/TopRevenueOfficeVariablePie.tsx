"use client"

import React, { useState, useMemo } from "react"
import type Highcharts from "highcharts"
import LazyHighchartsReact from "./LazyHighchartsReact"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TAX_OFFICES, formatCurrency } from "@/constants/data"

// Use site palette (primary + supportive accent colors)
const siteColors = [
  '#8B1A1A', // primary (brand)
  '#FB923C', // warm accent
  '#06B6D4', // cyan
  '#10B981', // green
  '#2563EB', // blue
]

// ── Period helpers ─────────────────────────────────────────────────────
const MONTHS_2026 = [
  "Jan 2026", "Feb 2026", "Mar 2026", "Apr 2026", "May 2026", "Jun 2026", "Jul 2026",
]

const MONTH_LABELS = MONTHS_2026.map((m) => m.replace(" 2026", ""))

type PeriodMode = "ytd" | "month" | "range"

function filterMonthlyData(
  data: { month: string; collected: number; target: number }[],
  mode: PeriodMode,
  startMonth: string,
  endMonth: string,
): number {
  if (mode === "month") {
    const entry = data.find((d) => d.month === startMonth)
    return entry?.collected ?? 0
  }

  if (mode === "ytd") {
    return data
      .filter((d) => MONTHS_2026.includes(d.month))
      .reduce((sum, d) => sum + d.collected, 0)
  }

  // range
  const startIdx = startMonth ? MONTHS_2026.indexOf(startMonth) : 0
  const endIdx = endMonth ? MONTHS_2026.indexOf(endMonth) : MONTHS_2026.length - 1

  return data
    .filter((d) => {
      const idx = MONTHS_2026.indexOf(d.month)
      return idx >= startIdx && idx <= endIdx
    })
    .reduce((sum, d) => sum + d.collected, 0)
}

export default function TopRevenueOfficeVariablePie() {
  const [periodMode, setPeriodMode] = useState<PeriodMode>("ytd")
  const [selectedStartMonth, setSelectedStartMonth] = useState(MONTHS_2026[0])
  const [selectedEndMonth, setSelectedEndMonth] = useState(MONTHS_2026[5])

  // ── Compute top offices based on filtered revenue ──
  const topWithRevenue = useMemo(() => {
    const withRevenue = TAX_OFFICES.map((office) => {
      const filteredRevenue = filterMonthlyData(
        office.monthlyData,
        periodMode,
        selectedStartMonth,
        selectedEndMonth,
      )
      return { ...office, filteredRevenue }
    })

    // Sort by filtered revenue descending, take top 5
    return withRevenue
      .slice()
      .sort((a, b) => b.filteredRevenue - a.filteredRevenue)
      .slice(0, 5)
  }, [periodMode, selectedStartMonth, selectedEndMonth])

  // ── Filter by search query ──
  const top = useMemo(() => topWithRevenue, [topWithRevenue])

  const data = top.map((office, idx) => ({
    name: office.fullName,
    y: office.filteredRevenue,
    z: Math.max(0, Math.round(office.achievedPercent ?? 0)),
    color: siteColors[idx % siteColors.length],
  }))

  // ── Label for display ──
  const periodLabel = useMemo(() => {
    switch (periodMode) {
      case "ytd":
        return "Year-to-Date (Jan – Jul 2026)"
      case "month":
        return `Month: ${selectedStartMonth}`
      case "range":
        const s = selectedStartMonth.replace(" 2026", "")
        const e = selectedEndMonth.replace(" 2026", "")
        return `${s} – ${e} 2026`
    }
  }, [periodMode, selectedStartMonth, selectedEndMonth])

  const chartOptions: Highcharts.Options = {
    chart: {
      type: "column",
      backgroundColor: "#ffffff",
      height: 340,
    },
    title: {
      text: `Top Offices (${periodLabel})`,
      style: { color: "#111827", fontWeight: "600", fontSize: "1rem" },
    },
    xAxis: {
      categories: top.map((office) => office.fullName),
      labels: {
        style: { color: "#475569", fontSize: "0.85rem" },
        rotation: 0,
      },
      title: { text: null },
    },
    yAxis: {
      title: {
        text: "Revenue",
        style: { color: "#111827", fontWeight: "600" },
      },
      labels: {
        formatter: function () {
          return `₦${Number(this.value).toLocaleString()}`
        },
        style: { color: "#475569", fontSize: "0.85rem" },
      },
    },
    tooltip: {
      headerFormat: '<span style="font-size:0.95rem;font-weight:600">{point.key}</span><br/>',
      pointFormat: '<span style="color:{point.color}">●</span> Revenue: <b>₦{point.y:,.0f}</b><br/>Achievement: <b>{point.z}%</b>',
      backgroundColor: "#ffffff",
      borderColor: "#e5e7f0",
      borderRadius: 10,
      shadow: false,
      style: { color: "#111827" },
    },
    credits: { enabled: false },
    plotOptions: {
      column: {
        borderRadius: 8,
        borderWidth: 0,
        pointPadding: 0.2,
        groupPadding: 0.1,
        dataLabels: { enabled: false },
      },
    },
    series: [
      {
        type: "column",
        name: "Revenue",
        data: data.map((item) => ({
          name: item.name,
          y: item.y,
          z: item.z,
          color: item.color,
        })),
      },
    ],
    responsive: {
      rules: [
        {
          condition: { maxWidth: 640 },
          chartOptions: {
            xAxis: {
              labels: { rotation: -45, align: "right", style: { fontSize: "0.75rem" } },
            },
            yAxis: {
              labels: { style: { fontSize: "0.75rem" } },
            },
          },
        },
      ],
    },
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <div>
          <CardTitle>Top 5 Offices by Revenue</CardTitle>
          <CardDescription>Highest collected revenue across ETO offices</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="w-full">
          <LazyHighchartsReact options={chartOptions} />
        </div>
      </CardContent>
    </Card>
  )
}