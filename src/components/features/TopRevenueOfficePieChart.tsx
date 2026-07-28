"use client"

import * as React from "react"
import { Label, Pie, PieChart, Sector } from "recharts"
import type { PieSectorDataItem } from "recharts/types/polar/Pie"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TAX_OFFICES, formatCurrency } from "@/constants/data"

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]

// ── Site design tokens ──────────────────────────────────────────────────
// Use the exact brand palette from tailwind.config.ts and index.css
const SITE_COLORS = [
  "#8B1A1A", // brand primary
  "#FB923C", // warm accent
  "#06B6D4", // cyan
  "#10B981", // green
  "#2563EB", // blue
]

const topOfficeData = TAX_OFFICES
  .slice()
  .sort((a, b) => b.collected - a.collected)
  .slice(0, 5)
  .map((office, idx) => ({
    id: office.id,
    office: office.fullName,
    revenue: office.collected,
    fill: SITE_COLORS[idx % SITE_COLORS.length],
  }))

const chartConfig = {
  visitors: {
    label: "Revenue",
  },
  office: {
    label: "Office",
  },
  ...topOfficeData.reduce((acc, item, index) => {
    acc[item.id] = {
      label: item.office,
      color: SITE_COLORS[index % SITE_COLORS.length],
    }
    return acc
  }, {} as Record<string, { label: string; color: string }>),
} satisfies ChartConfig

export function TopRevenueOfficePieChart() {
  const [activeOfficeId, setActiveOfficeId] = React.useState(topOfficeData[0].id)
  const [activeMonth, setActiveMonth] = React.useState(months[0])
  const [hoveredSliceId, setHoveredSliceId] = React.useState<string | null>(null)

  const activeIndex = React.useMemo(
    () => topOfficeData.findIndex((item) => item.id === activeOfficeId),
    [activeOfficeId]
  )

  const renderPieShape = React.useCallback(
    ({ outerRadius = 0, ...props }: PieSectorDataItem) => {
      return (
        <Sector
          {...props}
          outerRadius={hoveredSliceId ? (props.payload?.id === hoveredSliceId ? outerRadius + 8 : outerRadius - 2) : outerRadius}
        />
      )
    },
    [hoveredSliceId]
  )

  const activeItem = topOfficeData[activeIndex] ?? topOfficeData[0]

  const handleSliceEnter = React.useCallback((_: unknown, index: number) => {
    setHoveredSliceId(topOfficeData[index]?.id ?? null)
  }, [])

  const handleSliceLeave = React.useCallback(() => {
    setHoveredSliceId(null)
  }, [])

  return (
    <Card className="overflow-hidden">
      <ChartStyle id="top-office-revenue-pie" config={chartConfig} />
      <CardHeader className="flex flex-wrap items-start justify-between gap-3 space-y-0 pb-0">
        <div className="min-w-[220px] flex-1">
          <CardTitle className="text-lg sm:text-xl font-semibold text-gray-900">
            Top 5 Offices by Revenue
          </CardTitle>
          <CardDescription className="text-sm sm:text-base text-gray-500">
            Highest collected revenue across ETO offices
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={activeMonth} onValueChange={setActiveMonth}>
            <SelectTrigger
              className="h-8 w-full sm:min-w-[130px] sm:w-auto rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-sm text-slate-900 shadow-sm focus:border-[#8B1A1A] focus:ring-2 focus:ring-[#8B1A1A]/20"
              aria-label="Select a month"
            >
              <SelectValue placeholder="Select month" />
            </SelectTrigger>
            <SelectContent align="end" className="rounded-xl w-full sm:w-auto">
              {months.map((key) => {
                const config = chartConfig[key as keyof typeof chartConfig]
                if (!config) {
                  return null
                }
                return (
                  <SelectItem key={key} value={key} className="rounded-lg text-sm [&_span]:flex">
                    <div className="flex items-center gap-2 text-sm text-slate-900">
                      <span
                        className="flex h-3 w-3 shrink-0 rounded-full"
                        style={{
                          backgroundColor: `var(--color-${key})`,
                        }}
                      />
                      {config.label}
                    </div>
                  </SelectItem>
                )
              })}
            </SelectContent>
          </Select>
          <Select value={activeOfficeId} onValueChange={setActiveOfficeId}>
            <SelectTrigger
              className="h-8 w-full sm:min-w-[150px] sm:w-auto rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-sm text-slate-900 shadow-sm focus:border-[#8B1A1A] focus:ring-2 focus:ring-[#8B1A1A]/20"
              aria-label="Select office"
            >
              <SelectValue placeholder="Select office" />
            </SelectTrigger>
            <SelectContent align="end" className="rounded-xl w-full sm:w-auto">
              {topOfficeData.map((item) => (
                <SelectItem key={item.id} value={item.id} className="rounded-lg text-sm [&_span]:flex">
                  <div className="flex items-center gap-2 text-sm text-slate-900">
                    <span
                      className="flex h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: item.fill }}
                    />
                    {item.office}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-center pb-0">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 px-2">
          {/* Pie chart */}
          <ChartContainer
            id="top-office-revenue-pie"
            config={chartConfig}
            className="mx-auto aspect-square w-full max-w-[280px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={topOfficeData}
                dataKey="revenue"
                nameKey="office"
                innerRadius={60}
                strokeWidth={5}
                activeShape={renderPieShape}
                activeIndex={activeIndex}
                onMouseEnter={handleSliceEnter}
                onMouseLeave={handleSliceLeave}
              >
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-gray-900 text-3xl font-bold"
                          >
                            {formatCurrency(activeItem.revenue)}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 24}
                            className="fill-gray-500"
                          >
                            {activeItem.office}
                          </tspan>
                        </text>
                      )
                    }
                    return null
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>

          {/* Legend list with hover highlight */}
          <div className="w-full sm:w-48 flex-shrink-0">
            <ul className="space-y-2.5">
              {topOfficeData.map((item) => {
                const isHovered = hoveredSliceId === item.id
                const isSelected = activeOfficeId === item.id
                return (
                  <li
                    key={item.id}
                    onMouseEnter={() => setHoveredSliceId(item.id)}
                    onMouseLeave={() => setHoveredSliceId(null)}
                    onClick={() => setActiveOfficeId(item.id)}
                    className={`
                      flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer
                      transition-all duration-250 ease-out
                      ${isHovered || isSelected
                        ? "bg-gray-100 shadow-sm scale-[1.02]"
                        : "hover:bg-gray-50"
                      }
                    `}
                  >
                    <span
                      className={`
                        w-3 h-3 rounded-full shrink-0
                        transition-all duration-250 ease-out
                        ${isHovered ? "scale-125" : ""}
                      `}
                      style={{ background: item.fill }}
                    />
                    <div className="flex-1 min-w-0">
                      <div
                        className={`
                          text-xs font-semibold truncate
                          transition-colors duration-250
                          ${isHovered || isSelected ? "text-gray-900" : "text-gray-800"}
                        `}
                      >
                        {item.office}
                      </div>
                      <div className="text-[11px] text-gray-500 font-medium">
                        {formatCurrency(item.revenue)}
                      </div>
                    </div>
                    {isSelected && (
                      <svg className="w-3.5 h-3.5 text-[#8B1A1A] shrink-0" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                      </svg>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}