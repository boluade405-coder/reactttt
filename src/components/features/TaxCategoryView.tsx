import { useEffect, useState } from "react";
import {
  ComposedChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Cell, LabelList,
} from "recharts";

const taxHeads = [
  { name: "PAYE",           actual: 6.82, target: 14.2, color: "#c0392b",  pct: 48.0 },
  { name: "CIT",            actual: 4.51, target: 9.8,  color: "#e67e22",  pct: 46.0 },
  { name: "VAT",            actual: 3.28, target: 7.1,  color: "#f5a623",  pct: 46.2 },
  { name: "Petroleum PPT",  actual: 2.14, target: 5.5,  color: "#2980b9",  pct: 38.9 },
  { name: "Customs & Excise", actual: 1.05, target: 2.6, color: "#8e44ad", pct: 40.4 },
  { name: "Stamp Duty",     actual: 0.48, target: 1.1,  color: "#27ae60",  pct: 43.6 },
  { name: "Others",         actual: 0.20, target: 0.41, color: "#aaa",     pct: 48.8 },
];

const monthlyTax = [
  { month: "Jan", PAYE: 1.08, CIT: 0.72, VAT: 0.52, Others: 0.48 },
  { month: "Feb", PAYE: 1.14, CIT: 0.78, VAT: 0.55, Others: 0.51 },
  { month: "Mar", PAYE: 0.98, CIT: 0.61, VAT: 0.44, Others: 0.57 },
  { month: "Apr", PAYE: 1.32, CIT: 0.89, VAT: 0.61, Others: 0.68 },
  { month: "May", PAYE: 1.24, CIT: 0.82, VAT: 0.58, Others: 0.56 },
  { month: "Jun", PAYE: 1.06, CIT: 0.69, VAT: 0.58, Others: 0.95 },
];

const NeuTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#e0e0e0", boxShadow: "6px 6px 14px #bebebe,-6px -6px 14px #ffffff",
      borderRadius: "16px", padding: "10px 14px", fontFamily: "'Raleway',sans-serif", fontSize: "10px", fontWeight: 600 }}>
      <div style={{ color: "#aaa", fontSize: "9px", letterSpacing: "0.12em", marginBottom: "6px", textTransform: "uppercase" }}>{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ color: p.color, marginBottom: "2px" }}>{p.name}: ₦{Number(p.value).toFixed(2)}T</div>
      ))}
    </div>
  );
};

interface TaxCategoryViewProps { visible: boolean; }

export default function TaxCategoryView({ visible }: TaxCategoryViewProps) {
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
            Tax Head Breakdown
          </span>
          <span className="text-[8px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#2980b9", color: "#fff" }}>
            YTD 2026
          </span>
        </div>
        <span className="text-[10px] font-semibold" style={{ color: "#c0392b" }}>7 Revenue Streams</span>
      </div>

      {/* Main content: stacked bar + table */}
      <div className="flex-1 min-h-0 grid gap-4" style={{ gridTemplateColumns: "1.4fr 1fr" }}>

        {/* Stacked bar chart */}
        <div className="rounded-3xl flex flex-col" style={{
          background: "#e0e0e0",
          boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
          padding: "16px", ...se(120) }}>
          <div className="flex items-baseline justify-between mb-3 shrink-0">
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#aaa" }}>Monthly by Tax Type</span>
            <span className="text-[9px] font-semibold" style={{ color: "#888" }}>₦T</span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%" key={barsKey}>
              <ComposedChart data={monthlyTax} barSize={28} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fontFamily: "'Raleway',sans-serif", fill: "#aaa", fontWeight: 600 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fontFamily: "'Raleway',sans-serif", fill: "#bbb", fontWeight: 600 }} axisLine={false} tickLine={false} tickFormatter={v => `₦${v}T`} />
                <Tooltip content={<NeuTooltip />} cursor={{ fill: "rgba(0,0,0,0.03)", radius: 8 }} />
                <Bar dataKey="PAYE"   stackId="a" fill="#c0392b" radius={[0,0,0,0]} isAnimationActive animationBegin={300} animationDuration={800} />
                <Bar dataKey="CIT"    stackId="a" fill="#e67e22" isAnimationActive animationBegin={400} animationDuration={800} />
                <Bar dataKey="VAT"    stackId="a" fill="#f5a623" isAnimationActive animationBegin={500} animationDuration={800} />
                <Bar dataKey="Others" stackId="a" fill="#2980b9" radius={[6,6,0,0]} isAnimationActive animationBegin={600} animationDuration={800} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tax head progress table */}
        <div className="rounded-3xl flex flex-col" style={{
          background: "#e0e0e0",
          boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
          padding: "16px", ...se(180) }}>
          <span className="text-[10px] font-semibold uppercase tracking-widest shrink-0 mb-3" style={{ color: "#aaa" }}>
            Collection vs Target
          </span>
          <div className="flex-1 min-h-0 overflow-hidden flex flex-col gap-2.5">
            {taxHeads.map((t, i) => (
              <div key={i} style={{
                opacity: entered ? 1 : 0,
                transform: entered ? "translateX(0)" : "translateX(20px)",
                transition: `opacity 500ms ${ease} ${200 + i * 60}ms, transform 500ms ${ease} ${200 + i * 60}ms`,
              }}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-1.5">
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: t.color, flexShrink: 0 }} />
                    <span style={{ fontSize: "9px", fontWeight: 600, color: "#777", letterSpacing: "0.04em" }}>{t.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: "9px", fontWeight: 600, color: t.color }}>₦{t.actual}T</span>
                    <span style={{ fontSize: "8px", fontWeight: 600, color: "#bbb" }}>{t.pct}%</span>
                  </div>
                </div>
                <div style={{ height: "5px", borderRadius: "8px", background: "#d4d4d4", boxShadow: "inset 2px 2px 5px #c8c8c8, inset -2px -2px 5px #ececec", overflow: "hidden" }}>
                  <div style={{
                    height: "100%", borderRadius: "8px",
                    width: entered ? `${t.pct}%` : "0%",
                    background: `linear-gradient(90deg, ${t.color}aa, ${t.color})`,
                    boxShadow: `0 0 6px ${t.color}66`,
                    transition: `width 1.2s ${ease} ${280 + i * 60}ms`,
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary strip */}
      <div className="shrink-0 rounded-3xl grid gap-3" style={{
        gridTemplateColumns: "repeat(4,1fr)",
        background: "#e0e0e0",
        boxShadow: "inset 4px 4px 10px #d4d4d4,inset -4px -4px 10px #ececec",
        padding: "12px 20px",
        ...se(320),
      }}>
        {[
          { label: "Top Head", val: "PAYE", color: "#c0392b" },
          { label: "PAYE Collected", val: "₦6.82T", color: "#c0392b" },
          { label: "VAT Collected", val: "₦3.28T", color: "#f5a623" },
          { label: "CIT Collected", val: "₦4.51T", color: "#e67e22" },
        ].map((m, i) => (
          <div key={i} className="flex flex-col items-center gap-0.5">
            <span style={{ fontSize: "9px", fontWeight: 600, color: "#bbb", letterSpacing: "0.1em", textTransform: "uppercase" }}>{m.label}</span>
            <span style={{ fontSize: "13px", fontWeight: 600, color: m.color, letterSpacing: "-0.3px" }}>{m.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
