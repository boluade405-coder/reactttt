import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell,
} from "recharts";

const regions = [
  { name: "Lagos",          filed: 92, paid: 84, outstanding: "₦1.84T", color: "#c0392b"  },
  { name: "Abuja FCT",      filed: 88, paid: 79, outstanding: "₦0.92T", color: "#2980b9"  },
  { name: "Rivers",         filed: 81, paid: 72, outstanding: "₦0.73T", color: "#e67e22"  },
  { name: "Kano",           filed: 74, paid: 65, outstanding: "₦0.54T", color: "#8e44ad"  },
  { name: "Ogun",           filed: 78, paid: 68, outstanding: "₦0.41T", color: "#27ae60"  },
  { name: "Oyo",            filed: 71, paid: 62, outstanding: "₦0.38T", color: "#f5a623"  },
];

const complianceTypes = [
  { type: "PAYE Remittance",     rate: 84, target: 90, gap: 6,  color: "#c0392b"  },
  { type: "CIT Filing",          rate: 71, target: 85, gap: 14, color: "#e67e22"  },
  { type: "VAT Returns",         rate: 79, target: 88, gap: 9,  color: "#f5a623"  },
  { type: "WHT Deductions",      rate: 66, target: 80, gap: 14, color: "#2980b9"  },
  { type: "Stamp Duty Payment",  rate: 58, target: 75, gap: 17, color: "#8e44ad"  },
];

const NeuTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#e0e0e0", boxShadow: "6px 6px 14px #bebebe,-6px -6px 14px #ffffff",
      borderRadius: "16px", padding: "10px 14px", fontFamily: "'Raleway',sans-serif", fontSize: "10px", fontWeight: 600 }}>
      <div style={{ color: "#aaa", fontSize: "9px", letterSpacing: "0.1em", marginBottom: "4px", textTransform: "uppercase" }}>{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ color: p.color ?? "#c0392b" }}>{p.name}: {p.value}%</div>
      ))}
    </div>
  );
};

interface ComplianceViewProps { visible: boolean; }

export default function ComplianceView({ visible }: ComplianceViewProps) {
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
            Compliance & Pipeline
          </span>
          <span className="text-[8px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#e67e22", color: "#fff" }}>
            LIVE
          </span>
        </div>
        <span className="text-[10px] font-semibold" style={{ color: "#e67e22" }}>
          Outstanding: ₦4.82T
        </span>
      </div>

      {/* Charts row */}
      <div className="flex-1 min-h-0 grid gap-4" style={{ gridTemplateColumns: "1.4fr 1fr" }}>

        {/* Regional bar chart - Filed vs Paid */}
        <div className="rounded-3xl flex flex-col" style={{
          background: "#e0e0e0",
          boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
          padding: "16px", ...se(120) }}>
          <div className="flex items-baseline justify-between mb-3 shrink-0">
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#aaa" }}>Filing vs Payment Rate by Region (%)</span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%" key={barsKey}>
              <BarChart data={regions} barSize={14} barGap={3} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="name" tick={{ fontSize: 9, fontFamily: "'Raleway',sans-serif", fill: "#aaa", fontWeight: 600 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fontFamily: "'Raleway',sans-serif", fill: "#bbb", fontWeight: 600 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[0, 100]} />
                <Tooltip content={<NeuTooltip />} />
                <Bar dataKey="filed" name="Filed" radius={[4,4,0,0]} isAnimationActive animationBegin={300} animationDuration={800}>
                  {regions.map((r, i) => <Cell key={i} fill={r.color} />)}
                </Bar>
                <Bar dataKey="paid" name="Paid" radius={[4,4,0,0]} isAnimationActive animationBegin={500} animationDuration={800}>
                  {regions.map((r, i) => <Cell key={i} fill={r.color} opacity={0.45} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Compliance by type */}
        <div className="rounded-3xl flex flex-col" style={{
          background: "#e0e0e0",
          boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
          padding: "16px", ...se(180) }}>
          <div className="flex items-baseline justify-between mb-3 shrink-0">
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#aaa" }}>Compliance Gaps</span>
            <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#e67e22", color: "#fff" }}>Action Required</span>
          </div>
          <div className="flex-1 min-h-0 flex flex-col justify-between">
            {complianceTypes.map((c, i) => (
              <div key={i} style={{
                opacity: entered ? 1 : 0,
                transform: entered ? "translateX(0)" : "translateX(20px)",
                transition: `opacity 500ms ${ease} ${200 + i * 65}ms, transform 500ms ${ease} ${200 + i * 65}ms`,
              }}>
                <div className="flex justify-between items-center" style={{ marginBottom: "4px" }}>
                  <span style={{ fontSize: "9px", fontWeight: 600, color: "#666" }}>{c.type}</span>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: "8px", fontWeight: 600, color: "#c0392b" }}>-{c.gap}%</span>
                    <span style={{ fontSize: "9px", fontWeight: 600, color: c.color }}>{c.rate}%</span>
                  </div>
                </div>
                {/* Dual track: actual + gap */}
                <div style={{ height: "6px", borderRadius: "8px", background: "#d4d4d4", boxShadow: "inset 2px 2px 5px #c8c8c8, inset -2px -2px 5px #ececec", overflow: "hidden", position: "relative" }}>
                  <div style={{
                    position: "absolute", inset: 0,
                    width: `${c.target}%`,
                    background: "rgba(192,57,43,0.12)",
                    borderRadius: "8px",
                  }} />
                  <div style={{
                    height: "100%", borderRadius: "8px",
                    width: entered ? `${c.rate}%` : "0%",
                    background: `linear-gradient(90deg, ${c.color}88, ${c.color})`,
                    boxShadow: `0 0 6px ${c.color}55`,
                    transition: `width 1.2s ${ease} ${280 + i * 65}ms`,
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom metrics */}
      <div className="shrink-0 rounded-3xl grid" style={{
        gridTemplateColumns: "repeat(4,1fr)",
        background: "#e0e0e0",
        boxShadow: "inset 4px 4px 10px #d4d4d4,inset -4px -4px 10px #ececec",
        padding: "12px 20px", ...se(320),
      }}>
        {[
          { label: "Avg Filing Rate",   val: "80.7%", color: "#2980b9"  },
          { label: "Avg Payment Rate",  val: "71.7%", color: "#27ae60"  },
          { label: "Outstanding (Lagos)", val: "₦1.84T", color: "#c0392b" },
          { label: "Compliance Gap",    val: "₦4.82T", color: "#e67e22" },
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
