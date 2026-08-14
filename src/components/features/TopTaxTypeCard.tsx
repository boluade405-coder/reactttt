import {
  Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid,
} from "recharts";
import { TrendingUp, Activity, Maximize2, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { TAX_TYPE_REVENUE_DATA } from "../../constants/taxTypeRevenueData";
import Modal from "../../pages/Modal";

const BRAND = "#8B1A1A";

const MONTH_OPTIONS = [
  { value: "all", label: "All Months (YTD)" },
  { value: "Jan 2026", label: "Jan" },
  { value: "Feb 2026", label: "Feb" },
  { value: "Mar 2026", label: "Mar" },
  { value: "Apr 2026", label: "Apr" },
  { value: "May 2026", label: "May" },
  { value: "Jun 2026", label: "Jun" },
  { value: "Jul 2026", label: "Jul" },
];

// Sort all 37 tax types by ytdRevenue descending
const sortedTaxTypes = [...TAX_TYPE_REVENUE_DATA]
  .sort((a, b) => b.ytdRevenue - a.ytdRevenue);

const totalAllTaxes = sortedTaxTypes.reduce((s, t) => s + t.ytdRevenue, 0);

function getRevenueForMonth(taxType: typeof TAX_TYPE_REVENUE_DATA[0], monthLabel: string): number {
  if (monthLabel === "all") return taxType.ytdRevenue;
  const entry = taxType.monthlyData.find(m => m.month === monthLabel);
  return entry ? entry.revenue : 0;
}

function formatNaira(value: number): string {
  if (value >= 1_000_000_000) return `₦${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `₦${(value / 1_000_000).toFixed(1)}M`;
  return `₦${(value / 1_000).toFixed(0)}K`;
}

function formatTooltipValue(value: number): string {
  if (value >= 1_000) return `₦${(value / 1_000).toFixed(2)}B`;
  return `₦${value}M`;
}

const TAX_TYPE_INSIGHTS = [
  (topType: string, totalTypes: number, monthLabel: string) =>
    `Current leader ${topType} is driving revenue performance among ${totalTypes} tax types for ${monthLabel}.`,
  (topType: string) =>
    `Growth alert: ${topType} remains the strongest contributor this period and should stay monitored.`,
  (topType: string) =>
    `Revenue mix shows ${topType} outpacing its closest peer with a broad collection margin.`,
  (topType: string) =>
    `This tax type is a major collection source — review policy and enforcement focus for ${topType}.`,
  (topType: string) =>
    `Top 10 tax types represent the majority of revenue, led by ${topType}.`,
]

export default function TopTaxTypeCard() {
  const [expanded, setExpanded] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [dropOpen, setDropOpen] = useState(false);
  const [insightIndex, setInsightIndex] = useState(0);
  const [insightVisible, setInsightVisible] = useState(true);

  const topTypeName = sortedTaxTypes.length ? sortedTaxTypes[0].name : 'N/A';
  const insightLabels = useMemo(() =>
    TAX_TYPE_INSIGHTS.map((insight) =>
      insight(topTypeName, sortedTaxTypes.length, MONTH_OPTIONS.find(m => m.value === selectedMonth)?.label || 'All Months'),
    ),
    [selectedMonth, topTypeName],
  );

  useEffect(() => {
    let fadeTimer: number | undefined;
    const rotationTimer = window.setInterval(() => {
      setInsightVisible(false);
      fadeTimer = window.setTimeout(() => {
        setInsightIndex((current) => (current + 1) % insightLabels.length);
        setInsightVisible(true);
      }, 400);
    }, 6500);

    return () => {
      window.clearInterval(rotationTimer);
      if (fadeTimer) window.clearTimeout(fadeTimer);
    };
  }, [insightLabels.length]);

  // Top 10 for card view
  const chartData = useMemo(() =>
    sortedTaxTypes.slice(0, 10).map((t) => ({
      name: t.name,
      label: t.label,
      revenue: Math.round(getRevenueForMonth(t, selectedMonth) / 1_000_000),
    })),
    [selectedMonth]
  );

  // All 37 tax types for expanded modal view
  const expandedChartData = useMemo(() =>
    sortedTaxTypes.map((t) => ({
      name: t.name,
      label: t.label,
      revenue: Math.round(getRevenueForMonth(t, selectedMonth) / 1_000_000),
    })),
    [selectedMonth]
  );

  // Filtered top tax type for the selected month
  const filteredTopTaxType = [...sortedTaxTypes].sort((a, b) =>
    getRevenueForMonth(b, selectedMonth) - getRevenueForMonth(a, selectedMonth)
  )[0];

  const filteredTotal = selectedMonth === "all"
    ? totalAllTaxes
    : sortedTaxTypes.reduce((s, t) => s + getRevenueForMonth(t, selectedMonth), 0);
  const revenuePercent = filteredTotal ? (getRevenueForMonth(filteredTopTaxType, selectedMonth) / filteredTotal * 100) : 0;
  const percentBadgeStyles = revenuePercent >= 0
    ? 'bg-emerald-50 text-emerald-600'
    : 'bg-red-50 text-[#8B1A1A]';

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-gray-300 transition-all duration-200 shadow-sm group">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2 text-gray-400 text-xs">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Top Tax Types by Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            {/* Month Filter */}
            <div className="relative">
              <button
                onClick={() => setDropOpen(o => !o)}
                className="flex items-center gap-1 text-[10px] text-gray-400 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 hover:bg-gray-100 transition-colors"
              >
                {MONTH_OPTIONS.find(m => m.value === selectedMonth)?.label || "All Months"}
                <ChevronDown className="w-3 h-3" />
              </button>
              {dropOpen && (
                <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 min-w-[140px] py-1">
                  {MONTH_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => { setSelectedMonth(opt.value); setDropOpen(false) }}
                      className={`w-full px-3 py-1.5 text-left text-xs transition-colors hover:bg-gray-50
                        ${selectedMonth === opt.value ? 'text-[#8B1A1A] bg-red-50 font-medium' : 'text-gray-600'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => setExpanded(true)}
              className="text-gray-300 hover:text-gray-600 transition-colors opacity-0 group-hover:opacity-100"
              title="Expand"
            >
              <Maximize2 className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="flex items-end gap-4 mb-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-gray-400 text-xs mb-0.5">
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: BRAND }} />
              <span className="truncate font-semibold">#{1} {filteredTopTaxType.name}</span>
            </div>
            <p className="text-gray-900 text-xl font-bold truncate">
              {formatNaira(getRevenueForMonth(filteredTopTaxType, selectedMonth))}
            </p>
            <p className="text-gray-400 text-[10px] mt-0.5 truncate">{filteredTopTaxType.label}</p>
          </div>
          <div className="flex-shrink-0">
            <span className={`inline-flex items-center gap-1 ${percentBadgeStyles} text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap`}>
              <ArrowUpRight className="w-3 h-3" />
              {revenuePercent.toFixed(1)}% of total
            </span>
          </div>
        </div>

        <div className="h-36">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 0, right: 8, left: 0, bottom: 0 }} barSize={10} barGap={2} layout="vertical">
              <CartesianGrid strokeDasharray="4 4" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#999", fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fill: "#888", fontSize: 9 }} axisLine={false} tickLine={false} width={42} />
              <Tooltip
                contentStyle={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 11 }}
                labelStyle={{ color: "#888" }}
                itemStyle={{ color: BRAND }}
                formatter={(v: any) => [formatTooltipValue(v), "Revenue"]}
                labelFormatter={(label: string) => {
                  const item = chartData.find(d => d.name === label);
                  return item ? `${item.name} — ${item.label}` : label;
                }}
              />
              <Bar dataKey="revenue" fill={BRAND} radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mb-4 rounded-2xl bg-red-50/70 px-4 py-2">
          <div className="flex items-start gap-3">
            <div className="sticky top-2 flex-shrink-0">
              <span className="inline-flex items-center justify-center h-9 w-9 rounded-2xl bg-emerald-50 text-emerald-600 shadow-sm">
                <Activity className="w-4 h-4" />
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-[8px] uppercase tracking-widest font-semibold text-[#8B1A1A]/80 mb-1">AI INSIGHT</p>
              <p
                key={insightIndex}
                className={`text-[11px] leading-5 text-[#2d374b] transition-all duration-500 ${
                  insightVisible ? 'animate-fade-up opacity-100' : '-translate-y-2 opacity-0'
                }`}
              >
                {insightLabels[insightIndex]}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Modal open={expanded} onOpenChange={setExpanded}>
        <div className="flex flex-col max-h-[85vh]">
          {/* Sticky Header */}
          <div className="flex items-center justify-between flex-shrink-0 p-6 pb-3 border-b border-gray-100">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Tax Types Revenue Ranking</h2>
              <p className="text-sm text-gray-500">All {sortedTaxTypes.length} tax types sorted by revenue · {MONTH_OPTIONS.find(m => m.value === selectedMonth)?.label}</p>
            </div>
            <div className="flex items-center gap-2">
              {/* Month Filter in modal */}
              <div className="relative">
                <button
                  onClick={() => setDropOpen(o => !o)}
                  className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-100 transition-colors"
                >
                  {MONTH_OPTIONS.find(m => m.value === selectedMonth)?.label || "All Months"}
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                {dropOpen && (
                  <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 min-w-[160px] py-1">
                    {MONTH_OPTIONS.map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => { setSelectedMonth(opt.value); setDropOpen(false) }}
                        className={`w-full px-3 py-1.5 text-left text-xs transition-colors hover:bg-gray-50
                          ${selectedMonth === opt.value ? 'text-[#8B1A1A] bg-red-50 font-medium' : 'text-gray-600'}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={() => setExpanded(false)}
                className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div data-lenis-prevent className="flex-1 overflow-y-auto min-h-0 space-y-4 p-6 pt-4">
            <div className="flex items-center gap-6 flex-wrap">
              <div>
                <p className="text-gray-400 text-xs mb-0.5">#1 {filteredTopTaxType.name}</p>
                <p className="text-gray-900 text-2xl font-bold">
                  {formatNaira(getRevenueForMonth(filteredTopTaxType, selectedMonth))}
                </p>
                <p className="text-gray-400 text-[10px]">{filteredTopTaxType.label}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">% of Total</p>
                <p className="text-gray-900 text-2xl font-bold">
                  {(getRevenueForMonth(filteredTopTaxType, selectedMonth) / filteredTotal * 100).toFixed(1)}%
                </p>
              </div>
              <div className="ml-auto">
                <span className="inline-flex items-center gap-1 bg-red-50 text-[#8B1A1A] text-sm px-3 py-1.5 rounded-full font-medium whitespace-nowrap">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Top Revenue
                </span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3" style={{ height: Math.max(320, sortedTaxTypes.length * 28) }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={expandedChartData} margin={{ left: 64, right: 12 }} barSize={10} layout="vertical">
                  <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" horizontal={false} />
                  <XAxis type="number" tick={{ fill: "#888", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="name" type="category" tick={{ fill: "#666", fontSize: 10 }} axisLine={false} tickLine={false} width={64} />
                  <Tooltip
                    contentStyle={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 11 }}
                    labelStyle={{ color: "#888" }}
                    itemStyle={{ color: BRAND }}
                    formatter={(v: any) => [formatTooltipValue(v), "Revenue"]}
                    labelFormatter={(label: string) => {
                      const item = sortedTaxTypes.find(t => t.name === label);
                      return item ? `${item.name} — ${item.label}` : label;
                    }}
                  />
                  <Bar dataKey="revenue" fill={BRAND} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              {[
                { label: "Total Tax Types", value: `${sortedTaxTypes.length}` },
                { label: "#1 Revenue", value: `${filteredTopTaxType.name} — ${formatNaira(getRevenueForMonth(filteredTopTaxType, selectedMonth))}` },
                { label: "Total All Taxes", value: `${formatNaira(filteredTotal)}` },
              ].map((s) => (
                <div key={s.label} className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                  <p className="text-gray-400 mb-1">{s.label}</p>
                  <p className="text-gray-900 font-medium">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}