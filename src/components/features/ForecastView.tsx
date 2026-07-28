import { useEffect, useState } from "react";
import {
  ComposedChart, Line, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, ReferenceLine, Legend,
} from "recharts";

const forecastData = [
  { month: "Jan", actual: 2.80, projected: 2.80, target: 3.39, low: 2.60, high: 3.00 },
  { month: "Feb", actual: 3.10, projected: 3.10, target: 3.39, low: 2.90, high: 3.30 },
  { month: "Mar", actual: 2.60, projected: 2.60, target: 3.39, low: 2.40, high: 2.80 },
  { month: "Apr", actual: 3.50, projected: 3.50, target: 3.39, low: 3.30, high: 3.70 },
  { month: "May", actual: 3.20, projected: 3.20, target: 3.39, low: 3.00, high: 3.40 },
  { month: "Jun", actual: 3.28, projected: 3.28, target: 3.39, low: 3.08, high: 3.48 },
  { month: "Jul", actual: null, projected: 3.10, target: 3.39, low: 2.80, high: 3.40 },
  { month: "Aug", actual: null, projected: 3.42, target: 3.39, low: 3.10, high: 3.74 },
  { month: "Sep", actual: null, projected: 3.65, target: 3.39, low: 3.30, high: 4.00 },
  { month: "Oct", actual: null, projected: 3.85, target: 3.39, low: 3.45, high: 4.25 },
  { month: "Nov", actual: null, projected: 3.90, target: 3.39, low: 3.48, high: 4.32 },
  { month: "Dec", actual: null, projected: 4.10, target: 3.39, low: 3.62, high: 4.58 },
];

const forecastMetrics = [
  { label: "H1 Actual",        val: "₦18.48T", color: "#c0392b",  note: "Jan–Jun" },
  { label: "H2 Projected",     val: "₦22.02T", color: "#2980b9",  note: "Jul–Dec" },
  { label: "Year-End Forecast", val: "₦40.50T", color: "#f5a623",  note: "99.5% of target" },
  { label: "Required Monthly", val: "₦3.70T",  color: "#27ae60",  note: "Jul–Dec avg needed" },
];

const NeuTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#e0e0e0", boxShadow: "6px 6px 14px #bebebe,-6px -6px 14px #ffffff",
      borderRadius: "16px", padding: "10px 14px", fontFamily: "'Raleway',sans-serif", fontSize: "10px", fontWeight: 600 }}>
      <div style={{ color: "#aaa", fontSize: "9px", letterSpacing: "0.1em", marginBottom: "6px", textTransform: "uppercase" }}>{label}</div>
      {payload.filter((p: any) => p.name === "actual" || p.name === "projected" || p.name === "target").map((p: any, i: number) => (
        p.value != null ? <div key={i} style={{ color: p.color }}>{p.name}: ₦{Number(p.value).toFixed(2)}T</div> : null
      ))}
    </div>
  );
};

interface ForecastViewProps { visible: boolean; }

export default function ForecastView({ visible }: ForecastViewProps) {
  const [entered, setEntered] = useState(false);
  const [barsKey, setBarsKey] = useState(0);
  const ease = "cubic-bezier(0.22,1,0.36,1)";

  useEffect(() => {
    if (!visible) { setEntered(false); return; }
    const t = setTimeout(() => { setEntered(true); setBarsKey(k => k + 1); }, 80);
    return () => clearTimeout(t);
  }, [visible]);

  const se = (delay = 0) => ({
    opacity: entered ? 1 : 0,
    transform: entered ? "translateY(0) scale(1)" : "translateY(28px) scale(0.97)",
    filter: entered ? "blur(0px)" : "blur(8px)",
    transition: `opacity 600ms ${ease} ${delay}ms, transform 600ms ${ease} ${delay}ms, filter 400ms ease ${delay}ms`,
    willChange: "opacity, transform, filter" as const,
  });

  return (
    <div className="w-full h-full flex flex-col gap-4 overflow-hidden" style={{ fontFamily: "'Raleway',sans-serif" }}>

      {/* Header */}
      <div className="shrink-0 flex items-center justify-between" style={se(60)}>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "#999", letterSpacing: "0.18em" }}>
            Revenue Forecast
          </span>
          <span className="text-[8px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#27ae60", color: "#fff" }}>
            12-MONTH
          </span>
        </div>
        <div className="flex items-center gap-3">
          {[
            { dot: "#c0392b", label: "Actual" },
            { dot: "#2980b9", label: "Projected" },
            { dot: "#f5a623", label: "Target" },
          ].map((l, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: l.dot }} />
              <span style={{ fontSize: "9px", fontWeight: 600, color: "#aaa", letterSpacing: "0.06em" }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-0 rounded-3xl flex flex-col" style={{
        background: "#e0e0e0",
        boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
        padding: "16px", ...se(120) }}>
        <div className="flex items-baseline justify-between mb-3 shrink-0">
          <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#aaa" }}>
            Monthly Collections vs Projection vs Target
          </span>
          <span className="text-[10px] font-semibold" style={{ color: "#2980b9" }}>Confidence Band ±10%</span>
        </div>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%" key={barsKey}>
            <ComposedChart data={forecastData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fontFamily: "'Raleway',sans-serif", fill: "#aaa", fontWeight: 600 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fontFamily: "'Raleway',sans-serif", fill: "#bbb", fontWeight: 600 }} axisLine={false} tickLine={false} tickFormatter={v => `₦${v}T`} domain={[0, 5]} />
              <Tooltip content={<NeuTooltip />} />
              {/* Confidence band */}
              <Area dataKey="high" stroke="none" fill="#2980b9" fillOpacity={0.08} isAnimationActive animationBegin={600} animationDuration={1000} />
              <Area dataKey="low"  stroke="none" fill="#e0e0e0" fillOpacity={1}    isAnimationActive animationBegin={600} animationDuration={1000} />
              {/* Target reference */}
              <ReferenceLine y={3.39} stroke="#f5a623" strokeDasharray="4 4" strokeWidth={1.5} />
              {/* Lines */}
              <Line type="monotone" dataKey="projected" name="projected" stroke="#2980b9" strokeWidth={2.5} strokeDasharray="6 3"
                dot={{ r: 3, fill: "#e0e0e0", stroke: "#2980b9", strokeWidth: 2 }} connectNulls
                isAnimationActive animationBegin={300} animationDuration={1200} />
              <Line type="monotone" dataKey="actual" name="actual" stroke="#c0392b" strokeWidth={3}
                dot={{ r: 4, fill: "#e0e0e0", stroke: "#c0392b", strokeWidth: 2.5 }} connectNulls={false}
                isAnimationActive animationBegin={100} animationDuration={1000} />
              <Line type="monotone" dataKey="target" name="target" stroke="#f5a623" strokeWidth={1.5} strokeDasharray="2 4"
                dot={false} connectNulls isAnimationActive animationBegin={200} animationDuration={900} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Metrics strip */}
      <div className="shrink-0 rounded-3xl grid gap-3" style={{
        gridTemplateColumns: "repeat(4,1fr)",
        background: "#e0e0e0",
        boxShadow: "inset 4px 4px 10px #d4d4d4,inset -4px -4px 10px #ececec",
        padding: "12px 20px", ...se(360),
      }}>
        {forecastMetrics.map((m, i) => (
          <div key={i} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: "2px",
            opacity: entered ? 1 : 0,
            transform: entered ? "translateY(0)" : "translateY(16px)",
            transition: `opacity 400ms ${ease} ${380 + i * 50}ms, transform 400ms ${ease} ${380 + i * 50}ms`,
          }}>
            <span style={{ fontSize: "9px", fontWeight: 600, color: "#bbb", letterSpacing: "0.1em", textTransform: "uppercase" }}>{m.label}</span>
            <span style={{ fontSize: "13px", fontWeight: 600, color: m.color, letterSpacing: "-0.3px" }}>{m.val}</span>
            <span style={{ fontSize: "8px", fontWeight: 600, color: "#ccc", letterSpacing: "0.05em" }}>{m.note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
