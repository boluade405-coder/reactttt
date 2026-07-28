import React from "react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip
} from "recharts";

interface ZoneRadarChartProps {
  data: { zone: string; revenue: number; target: number }[];
}

const BRAND = "#8B1A1A";

export default function ZoneRadarChart({ data }: ZoneRadarChartProps) {
  const formatted = data.map((d) => ({
    ...d,
    zone: d.zone.replace("North ", "N.").replace("South ", "S."),
  }));

  return (
    <div
      className="rounded-2xl px-5 pt-5 pb-4 w-full md:w-1/2"
      style={{
        background: "#fff",
        border: "1px solid rgba(0,0,0,0.07)",
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        fontFamily: "'Raleway', sans-serif",
      }}
    >
      <div className="mb-2">
        <p style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a" }}>Revenue by Geopolitical Zone</p>
        <p style={{ fontSize: 11, color: "#9ca3af" }}>Aggregate collection per zone (₦M)</p>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <RadarChart data={formatted} outerRadius={130}>
          <PolarGrid stroke="#f0e8e8" />
          <PolarAngleAxis
            dataKey="zone"
            tick={{ fontSize: 11, fontFamily: "'Raleway', sans-serif", fill: "#6b7280" }}
          />
          <PolarRadiusAxis tick={{ fontSize: 10, fill: "#d1d5db" }} />
          <Tooltip
            contentStyle={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, borderRadius: 10 }}
            formatter={(v: number) => [`₦${v.toLocaleString()}M`]}
          />
          <Radar name="Revenue" dataKey="revenue" stroke={BRAND} fill={BRAND} fillOpacity={0.2} strokeWidth={2} />
          <Radar name="Target" dataKey="target" stroke="rgba(139,26,26,0.35)" fill="none" strokeDasharray="4 3" strokeWidth={1.5} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}