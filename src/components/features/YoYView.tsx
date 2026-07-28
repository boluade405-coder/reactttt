import { useEffect, useState } from "react";
import {
  ComposedChart, Bar, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell,
} from "recharts";

const yoyMonthly = [
  { month: "Jan", y2024: 2.10, y2025: 2.48, y2026: 2.80 },
  { month: "Feb", y2024: 2.28, y2025: 2.71, y2026: 3.10 },
  { month: "Mar", y2024: 1.95, y2025: 2.30, y2026: 2.60 },
  { month: "Apr", y2024: 2.62, y2025: 3.02, y2026: 3.50 },
  { month: "May", y2024: 2.44, y2025: 2.84, y2026: 3.20 },
  { month: "Jun", y2024: 2.48, y2025: 2.92, y2026: 3.28 },
];

const growthData = [
  { name: "PAYE",    g2025: 14.2, g2026: 12.1, color: "#c0392b"  },
  { name: "CIT",     g2025: 10.8, g2026: 18.4, color: "#e67e22"  },
  { name: "VAT",     g2025:  8.4, g2026: 15.6, color: "#f5a623"  },
  { name: "PPT",     g2025:  6.1, g2026:  4.2, color: "#2980b9"  },
  { name: "Customs", g2025:  9.2, g2026: 11.8, color: "#8e44ad"  },
];

const yoyKpi = [
  { label: "2024 H1 Total", val: "₦13.87T", note: "Jan–Jun 2024", color: "#bdc3c7" },
  { label: "2025 H1 Total", val: "₦16.27T", note: "+17.3% YoY",  color: "#aaa"     },
  { label: "2026 H1 Total", val: "₦18.48T", note: "+13.6% YoY",  color: "#c0392b"  },
  { label: "3-Year CAGR",   val: "+15.4%",  note: "2024→2026",   color: "#27ae60"  },
];

const NeuTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#e0e0e0", boxShadow: "6px 6px 14px #bebebe,-6px -6px 14px #ffffff",
      borderRadius: "16px", padding: "10px 14px", fontFamily: "'Raleway',sans-serif", fontSize: "10px", fontWeight: 600 }}>
      <div style={{ color: "#aaa", fontSize: "9px", letterSpacing: "0.1em", marginBottom: "6px", textTransform: "uppercase" }}>{label}</div>
      {payload.map((p: any, i: number) => (
        p.value != null ? <div key={i} style={{ color: p.color }}>{p.name}: {typeof p.value === "number" && p.value < 10 ? `₦${Number(p.value).toFixed(2)}T` : `+${p.value}%`}</div> : null
      ))}
    </div>
  );
};

interface YoYViewProps { visible: boolean; }

export default function YoYView({ visible }: YoYViewProps) {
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
            Year-over-Year Analysis
          </span>
          <span className="text-[8px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#16a085", color: "#fff" }}>
            3-YEAR
          </span>
        </div>
        <div className="flex items-center gap-3">
          {[
            { dot: "#d4d4d4", label: "2024" },
            { dot: "#aaa",    label: "2025" },
            { dot: "#c0392b", label: "2026" },
          ].map((l, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: l.dot }} />
              <span style={{ fontSize: "9px", fontWeight: 600, color: "#aaa" }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Charts row */}
      <div className="flex-1 min-h-0 grid gap-4" style={{ gridTemplateColumns: "1.45fr 1fr" }}>

        {/* YoY grouped bar chart */}
        <div className="rounded-3xl flex flex-col" style={{
          background: "#e0e0e0",
          boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
          padding: "16px", ...se(120) }}>
          <span className="text-[10px] font-semibold uppercase tracking-widest shrink-0 mb-3" style={{ color: "#aaa" }}>
            Monthly: 2024 vs 2025 vs 2026 (₦T)
          </span>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%" key={barsKey}>
              <ComposedChart data={yoyMonthly} barSize={12} barGap={2} margin={{ top: 6, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fontFamily: "'Raleway',sans-serif", fill: "#aaa", fontWeight: 600 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fontFamily: "'Raleway',sans-serif", fill: "#bbb", fontWeight: 600 }} axisLine={false} tickLine={false} tickFormatter={v => `₦${v}T`} />
                <Tooltip content={<NeuTooltip />} />
                <Bar dataKey="y2024" name="2024" fill="#d4d4d4" radius={[4,4,0,0]} isAnimationActive animationBegin={200} animationDuration={800} />
                <Bar dataKey="y2025" name="2025" fill="#aaaaaa" radius={[4,4,0,0]} isAnimationActive animationBegin={350} animationDuration={800} />
                <Bar dataKey="y2026" name="2026" radius={[4,4,0,0]} isAnimationActive animationBegin={500} animationDuration={800}>
                  {yoyMonthly.map((_, i) => <Cell key={i} fill="#c0392b" />)}
                </Bar>
                <Line type="monotone" dataKey="y2026" name="Trend 2026" stroke="#c0392b" strokeWidth={0} dot={false} legendType="none" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Growth rate by tax head */}
        <div className="rounded-3xl flex flex-col" style={{
          background: "#e0e0e0",
          boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
          padding: "16px", ...se(180) }}>
          <span className="text-[10px] font-semibold uppercase tracking-widest shrink-0 mb-3" style={{ color: "#aaa" }}>
            YoY Growth by Tax Head
          </span>
          <div className="flex-1 min-h-0 flex flex-col justify-between">
            {growthData.map((g, i) => (
              <div key={i} style={{
                opacity: entered ? 1 : 0,
                transform: entered ? "translateX(0)" : "translateX(20px)",
                transition: `opacity 500ms ${ease} ${200 + i * 65}ms, transform 500ms ${ease} ${200 + i * 65}ms`,
              }}>
                <div className="flex justify-between items-center" style={{ marginBottom: "5px" }}>
                  <div className="flex items-center gap-1.5">
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: g.color }} />
                    <span style={{ fontSize: "9px", fontWeight: 600, color: "#666" }}>{g.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <span style={{ fontSize: "8px", fontWeight: 600, color: "#bbb" }}>25</span>
                      <span style={{ fontSize: "9px", fontWeight: 600, color: "#aaa" }}>+{g.g2025}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span style={{ fontSize: "8px", fontWeight: 600, color: "#bbb" }}>26</span>
                      <span style={{ fontSize: "9px", fontWeight: 600, color: g.color }}>+{g.g2026}%</span>
                    </div>
                  </div>
                </div>
                {/* Split bar: 2025 vs 2026 growth */}
                <div style={{ display: "flex", gap: "3px", height: "5px" }}>
                  <div style={{ flex: 1, borderRadius: "4px", background: "#d4d4d4", boxShadow: "inset 2px 2px 4px #c8c8c8", overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: "4px", width: entered ? `${g.g2025 * 4}%` : "0%",
                      background: "#aaa", transition: `width 1.1s ${ease} ${280 + i * 65}ms` }} />
                  </div>
                  <div style={{ flex: 1, borderRadius: "4px", background: "#d4d4d4", boxShadow: "inset 2px 2px 4px #c8c8c8", overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: "4px", width: entered ? `${g.g2026 * 4}%` : "0%",
                      background: g.color, boxShadow: `0 0 5px ${g.color}66`,
                      transition: `width 1.1s ${ease} ${300 + i * 65}ms` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom KPI strip */}
      <div className="shrink-0 rounded-3xl grid" style={{
        gridTemplateColumns: "repeat(4,1fr)",
        background: "#e0e0e0",
        boxShadow: "inset 4px 4px 10px #d4d4d4,inset -4px -4px 10px #ececec",
        padding: "12px 20px", ...se(320),
      }}>
        {yoyKpi.map((m, i) => (
          <div key={i} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: "2px",
            opacity: entered ? 1 : 0,
            transform: entered ? "translateY(0)" : "translateY(16px)",
            transition: `opacity 400ms ${ease} ${340 + i * 50}ms, transform 400ms ${ease} ${340 + i * 50}ms`,
          }}>
            <span style={{ fontSize: "9px", fontWeight: 600, color: "#bbb", letterSpacing: "0.1em", textTransform: "uppercase" }}>{m.label}</span>
            <span style={{ fontSize: "13px", fontWeight: 600, color: m.color, letterSpacing: "-0.3px" }}>{m.val}</span>
            <span style={{ fontSize: "8px", fontWeight: 600, color: "#ccc" }}>{m.note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
