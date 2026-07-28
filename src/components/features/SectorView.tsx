import { useEffect, useState } from "react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, Tooltip, PieChart, Pie, Cell,
} from "recharts";

const sectors = [
  { name: "Oil & Gas",        actual: 5.82, target: 12.5, pct: 46.6, color: "#c0392b",  yoy: "+8.2%"  },
  { name: "Financial Svcs",   actual: 3.94, target: 8.0,  pct: 49.3, color: "#2980b9",  yoy: "+14.1%" },
  { name: "Manufacturing",    actual: 2.81, target: 6.2,  pct: 45.3, color: "#e67e22",  yoy: "+5.9%"  },
  { name: "Telecoms/IT",      actual: 2.18, target: 4.8,  pct: 45.4, color: "#8e44ad",  yoy: "+22.3%" },
  { name: "Trade & Commerce", actual: 1.74, target: 4.0,  pct: 43.5, color: "#27ae60",  yoy: "+3.1%"  },
  { name: "Real Estate",      actual: 1.12, target: 2.6,  pct: 43.1, color: "#f5a623",  yoy: "+11.7%" },
  { name: "Agriculture",      actual: 0.54, target: 1.4,  pct: 38.6, color: "#16a085",  yoy: "+1.8%"  },
  { name: "Others",           actual: 0.33, target: 1.21, pct: 27.3, color: "#bdc3c7",  yoy: "-2.4%"  },
];

const radarData = sectors.slice(0, 6).map(s => ({
  sector: s.name.split(" ")[0],
  actual: Math.round(s.pct),
  target: 100,
}));

const NeuTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#e0e0e0", boxShadow: "6px 6px 14px #bebebe,-6px -6px 14px #ffffff",
      borderRadius: "16px", padding: "10px 14px", fontFamily: "'Raleway',sans-serif", fontSize: "10px", fontWeight: 600 }}>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ color: p.color ?? "#c0392b" }}>{p.name}: {p.value}%</div>
      ))}
    </div>
  );
};

interface SectorViewProps { visible: boolean; }

export default function SectorView({ visible }: SectorViewProps) {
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
            Sector Revenue Drill-Down
          </span>
          <span className="text-[8px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#8e44ad", color: "#fff" }}>8 SECTORS</span>
        </div>
        <span className="text-[10px] font-semibold" style={{ color: "#888" }}>YTD vs Annual Target</span>
      </div>

      {/* Charts row */}
      <div className="flex-1 min-h-0 grid gap-4" style={{ gridTemplateColumns: "1fr 1.3fr" }}>

        {/* Radar chart */}
        <div className="rounded-3xl flex flex-col" style={{
          background: "#e0e0e0",
          boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
          padding: "16px", ...se(120) }}>
          <span className="text-[10px] font-semibold uppercase tracking-widest shrink-0 mb-2" style={{ color: "#aaa" }}>
            Collection Coverage %
          </span>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%" key={barsKey}>
              <RadarChart data={radarData} margin={{ top: 8, right: 20, bottom: 8, left: 20 }}>
                <PolarGrid stroke="rgba(0,0,0,0.07)" />
                <PolarAngleAxis dataKey="sector"
                  tick={{ fontSize: 9, fontFamily: "'Raleway',sans-serif", fill: "#aaa", fontWeight: 600 }} />
                <Radar name="Target" dataKey="target" stroke="#e0e0e0" fill="#d8d8d8" fillOpacity={0.5}
                  isAnimationActive animationBegin={200} animationDuration={900} />
                <Radar name="Actual" dataKey="actual" stroke="#c0392b" fill="#c0392b" fillOpacity={0.25}
                  isAnimationActive animationBegin={400} animationDuration={900} />
                <Tooltip content={<NeuTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Horizontal progress table */}
        <div className="rounded-3xl flex flex-col" style={{
          background: "#e0e0e0",
          boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
          padding: "16px", ...se(180) }}>
          <div className="flex items-baseline justify-between mb-3 shrink-0">
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#aaa" }}>Sector Performance</span>
            <span className="text-[9px] font-semibold" style={{ color: "#888" }}>Actual / Target (₦T)</span>
          </div>
          <div className="flex-1 min-h-0 flex flex-col justify-between">
            {sectors.map((s, i) => (
              <div key={i} style={{
                opacity: entered ? 1 : 0,
                transform: entered ? "translateX(0)" : "translateX(24px)",
                transition: `opacity 500ms ${ease} ${180 + i * 55}ms, transform 500ms ${ease} ${180 + i * 55}ms`,
              }}>
                <div className="flex justify-between items-center" style={{ marginBottom: "3px" }}>
                  <div className="flex items-center gap-1.5">
                    <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                    <span style={{ fontSize: "9px", fontWeight: 600, color: "#666" }}>{s.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: "8px", fontWeight: 600, color: s.yoy.startsWith("+") ? "#27ae60" : "#c0392b" }}>{s.yoy}</span>
                    <span style={{ fontSize: "9px", fontWeight: 600, color: s.color }}>₦{s.actual}T</span>
                    <span style={{ fontSize: "8px", fontWeight: 600, color: "#bbb" }}>{s.pct}%</span>
                  </div>
                </div>
                <div style={{ height: "4px", borderRadius: "6px", background: "#d4d4d4", boxShadow: "inset 2px 2px 4px #c8c8c8, inset -2px -2px 4px #ececec", overflow: "hidden" }}>
                  <div style={{
                    height: "100%", borderRadius: "6px",
                    width: entered ? `${s.pct}%` : "0%",
                    background: `linear-gradient(90deg, ${s.color}88, ${s.color})`,
                    transition: `width 1.2s ${ease} ${260 + i * 55}ms`,
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="shrink-0 rounded-3xl grid" style={{
        gridTemplateColumns: "repeat(4,1fr)",
        background: "#e0e0e0",
        boxShadow: "inset 4px 4px 10px #d4d4d4,inset -4px -4px 10px #ececec",
        padding: "12px 20px", ...se(320),
      }}>
        {[
          { label: "Top Sector",    val: "Oil & Gas",   color: "#c0392b" },
          { label: "Fastest Growth", val: "Telecoms",   color: "#8e44ad" },
          { label: "Avg Coverage",  val: "41.3%",       color: "#f5a623" },
          { label: "Total Sectors", val: "8",           color: "#2980b9" },
        ].map((m, i) => (
          <div key={i} className="flex flex-col items-center gap-0.5">
            <span style={{ fontSize: "9px", fontWeight: 600, color: "#bbb", letterSpacing: "0.1em", textTransform: "uppercase" }}>{m.label}</span>
            <span style={{ fontSize: "13px", fontWeight: 600, color: m.color }}>{m.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
