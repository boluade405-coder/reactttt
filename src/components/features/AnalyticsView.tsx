import { useEffect, useState } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// ─── Data ─────────────────────────────────────────────────────────────────────
const monthlyData = [
  { month: "Jan", revenue: 2.8,  trend: 2.75, index: 0 },
  { month: "Feb", revenue: 3.1,  trend: 2.92, index: 1 },
  { month: "Mar", revenue: 2.6,  trend: 2.83, index: 2 },
  { month: "Apr", revenue: 3.5,  trend: 3.05, index: 3 },
  { month: "May", revenue: 3.2,  trend: 3.28, index: 4 },
  { month: "Jun", revenue: 3.28, trend: 3.28, index: 5 },
  { month: "Jul", revenue: 0,    trend: null,  index: 6 },
];

const quarterlyData = [
  { name: "Q1 (Jan–Mar)", value: 8.5,  color: "#c0392b" },
  { name: "Q2 (Apr–Jun)", value: 9.98, color: "#f5a623" },
  { name: "Remaining",    value: 22.23, color: "#d0d0d0" },
];

// ─── Staggered bar shape ──────────────────────────────────────────────────────
interface StaggeredBarProps {
  x?: number; y?: number; width?: number; height?: number;
  index?: number; fill?: string; panelVisible?: boolean;
  revenue?: number;
}
function StaggeredBar(props: StaggeredBarProps) {
  const { x = 0, y = 0, width = 0, height = 0, index = 0, fill, panelVisible } = props;
  const [animated, setAnimated] = useState(false);
  const delay = 300 + index * 50;

  useEffect(() => {
    if (!panelVisible) { setAnimated(false); return; }
    const t = setTimeout(() => setAnimated(true), delay);
    return () => clearTimeout(t);
  }, [panelVisible, delay]);

  if (height <= 0) return null;
  return (
    <rect
      x={x} y={y} width={width} height={height}
      fill={fill} rx={6} ry={6}
      style={{
        transformOrigin: `${x + width / 2}px ${y + height}px`,
        transform: animated ? "scaleY(1)" : "scaleY(0)",
        transition: `transform 0.55s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    />
  );
}

// ─── Tooltips ─────────────────────────────────────────────────────────────────
const NeuTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-2xl text-xs font-semibold"
      style={{ background: "#e0e0e0", boxShadow: "6px 6px 14px #bebebe,-6px -6px 14px #ffffff",
               color: "#555", fontFamily: "'Raleway',sans-serif" }}>
      <div className="text-[10px] text-[#aaa] uppercase tracking-wider mb-1">{label}</div>
      {payload.map((p: any, i: number) =>
        p.value != null ? (
          <div key={i} style={{ color: p.color ?? "#c0392b" }}>
            {p.name === "trend" ? "Avg" : "Rev"}: ₦{Number(p.value).toFixed(2)}T
          </div>
        ) : null
      )}
    </div>
  );
};
const DonutTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="px-3 py-2 rounded-2xl text-xs font-semibold"
      style={{ background: "#e0e0e0", boxShadow: "6px 6px 14px #bebebe,-6px -6px 14px #ffffff",
               color: "#555", fontFamily: "'Raleway',sans-serif" }}>
      <div className="text-[10px] text-[#aaa] uppercase tracking-wider mb-0.5">{d.name}</div>
      <div style={{ color: d.payload.color }}>₦{Number(d.value).toFixed(2)}T</div>
    </div>
  );
};

// ─── Summary metric strip ──────────────────────────────────────────────────────
const metrics = [
  { label: "YTD Collections", val: "₦18.48T", color: "#c0392b" },
  { label: "Annual Target",   val: "₦40.71T", color: "#888"    },
  { label: "Completion",      val: "45.4%",   color: "#f5a623" },
  { label: "Remaining",       val: "₦22.23T", color: "#2980b9" },
];

// ─── Props ────────────────────────────────────────────────────────────────────
interface AnalyticsViewProps { visible: boolean; }

// ─── Animation delays per section ─────────────────────────────────────────────
// All keyed to `visible` prop. Triggered once container morph completes.
const D = {
  header: 60,    // filter chip / section title
  combo:  140,   // combo chart entrance
  donut:  200,   // donut chart entrance
  strip:  320,   // metric strip
  rows:   [360, 400, 440, 480], // table rows
};

export default function AnalyticsView({ visible }: AnalyticsViewProps) {
  const [barsKey, setBarsKey]         = useState(0);
  const [stripVisible, setStrip]      = useState(false);
  const [comboVisible, setCombo]      = useState(false);
  const [donutVisible, setDonut]      = useState(false);
  const [chipsVisible, setChips]      = useState(false);
  const [rowsVisible, setRows]        = useState<boolean[]>([false, false, false, false]);

  useEffect(() => {
    if (!visible) {
      setStrip(false); setCombo(false); setDonut(false); setChips(false);
      setRows([false, false, false, false]);
      return;
    }
    setBarsKey((k) => k + 1);
    const ts: ReturnType<typeof setTimeout>[] = [];
    ts.push(setTimeout(() => setChips(true),  D.header));
    ts.push(setTimeout(() => setCombo(true),  D.combo));
    ts.push(setTimeout(() => setDonut(true),  D.donut));
    ts.push(setTimeout(() => setStrip(true),  D.strip));
    D.rows.forEach((delay, i) => {
      ts.push(setTimeout(() => setRows((r) => { const n = [...r]; n[i] = true; return n; }), delay));
    });
    return () => ts.forEach(clearTimeout);
  }, [visible]);

  // shared easing
  const ease = "cubic-bezier(0.22,1,0.36,1)";

  // section entrance helper
  const sectionStyle = (v: boolean, delay = 0, extraY = 32) => ({
    opacity:    v ? 1 : 0,
    transform:  v ? "translateY(0) scale(1)" : `translateY(${extraY}px) scale(0.97)`,
    filter:     v ? "blur(0px)"  : "blur(8px)",
    transition: `opacity 600ms ${ease} ${delay}ms, transform 600ms ${ease} ${delay}ms, filter 420ms ease ${delay}ms`,
    willChange: "opacity, transform, filter" as const,
  });

  return (
    <div
      className="w-full h-full flex flex-col gap-5 overflow-hidden"
      style={{ fontFamily: "'Raleway',sans-serif", padding: "4px 0 0" }}
    >
      {/* ── Section label + filter chips ─────────────────────────────────── */}
      <div
        className="shrink-0 flex items-center justify-between gap-3"
        style={{
          opacity:    chipsVisible ? 1 : 0,
          transform:  chipsVisible ? "translateY(0)" : "translateY(-20px)",
          transition: `opacity 300ms ${ease} ${D.header}ms, transform 300ms ${ease} ${D.header}ms`,
        }}
      >
        <span
          className="text-[11px] font-semibold uppercase tracking-widest"
          style={{ color: "#999", letterSpacing: "0.18em" }}
        >
          Revenue Analytics
          <span
            className="ml-2 text-[9px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: "#c0392b", color: "#fff", letterSpacing: "0.06em" }}
          >
            YTD 2026
          </span>
        </span>

        {/* Filter chips */}
        <div className="flex items-center gap-2">
          {["Q1", "Q2", "YTD", "Annual"].map((chip, i) => {
            const active = chip === "YTD";
            return (
              <button
                key={chip}
                className="text-[9px] font-semibold px-3 py-1.5 rounded-full transition-all duration-200 active:scale-95"
                style={{
                  background: active ? "#c0392b" : "#e0e0e0",
                  color:      active ? "#fff"    : "#aaa",
                  boxShadow:  active
                    ? "3px 3px 8px rgba(192,57,43,0.3)"
                    : "4px 4px 10px #bebebe,-4px -4px 10px #ffffff",
                  border:    "none",
                  cursor:    "pointer",
                  letterSpacing: "0.08em",
                  transform: chipsVisible ? "translateY(0) scale(1)" : "translateY(-20px) scale(0.95)",
                  opacity:   chipsVisible ? 1 : 0,
                  transition: `
                    opacity   300ms ${ease} ${D.header + i * 40}ms,
                    transform 300ms ${ease} ${D.header + i * 40}ms,
                    background 0.2s, color 0.2s, box-shadow 0.2s
                  `,
                }}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Charts row ────────────────────────────────────────────────────── */}
      <div
        className="flex-1 min-h-0 grid gap-5"
        style={{ gridTemplateColumns: "1.45fr 1fr" }}
      >
        {/* Combo chart (Bar + Line) */}
        <div
          className="rounded-3xl flex flex-col"
          style={{
            background: "#e0e0e0",
            boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
            padding: "16px",
            ...sectionStyle(comboVisible, D.combo),
          }}
        >
          <div className="flex items-baseline justify-between mb-3 shrink-0">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#aaa" }}>
                Monthly Revenue
              </span>
              <span className="ml-2 text-[9px] font-semibold" style={{ color: "#888" }}>
                — Avg Trend
              </span>
            </div>
            <span className="text-[10px] font-semibold" style={{ color: "#c0392b" }}>
              Total: ₦18.48T
            </span>
          </div>

          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%" key={barsKey}>
              <ComposedChart
                data={monthlyData}
                barSize={30}
                margin={{ top: 6, right: 8, left: -22, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="month"
                  tick={{ fontSize: 10, fontFamily: "'Raleway',sans-serif", fill: "#aaa", fontWeight: 600 }}
                  axisLine={false} tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 9, fontFamily: "'Raleway',sans-serif", fill: "#bbb", fontWeight: 600 }}
                  axisLine={false} tickLine={false}
                  tickFormatter={(v) => `₦${v}T`}
                />
                <Tooltip content={<NeuTooltip />} cursor={{ fill: "rgba(192,57,43,0.04)", radius: 8 }} />
                <Bar
                  dataKey="revenue"
                  radius={[8, 8, 0, 0]}
                  isAnimationActive={false}
                  shape={(props: any) => {
                    const color =
                      props.revenue > 3.2 ? "#c0392b"
                      : props.revenue > 0 ? "#f5a623"
                      : "#d8d8d8";
                    return <StaggeredBar {...props} fill={color} panelVisible={comboVisible} />;
                  }}
                />
                <Line
                  type="monotone" dataKey="trend" name="trend"
                  stroke="#2980b9" strokeWidth={2.5}
                  dot={{ r: 4, fill: "#e0e0e0", stroke: "#2980b9", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: "#2980b9" }}
                  connectNulls={false}
                  isAnimationActive animationBegin={700} animationDuration={900}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut chart */}
        <div
          className="rounded-3xl flex flex-col"
          style={{
            background: "#e0e0e0",
            boxShadow: "inset 6px 6px 14px #d0d0d0,inset -6px -6px 14px #f0f0f0",
            padding: "16px",
            ...sectionStyle(donutVisible, D.donut),
            // extra spring: scale + rotate
            transform: donutVisible
              ? "translateY(0) scale(1.0) rotate(0deg)"
              : "translateY(32px) scale(0.85) rotate(-8deg)",
          }}
        >
          <div className="flex items-baseline justify-between mb-1 shrink-0">
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#aaa" }}>
              Revenue by Quarter
            </span>
            <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full"
              style={{ background: "#f5a623", color: "#fff" }}>
              45.4% done
            </span>
          </div>

          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%" key={barsKey}>
              <PieChart>
                <Pie
                  data={quarterlyData}
                  cx="42%" cy="50%"
                  innerRadius="42%" outerRadius="60%"
                  paddingAngle={3}
                  dataKey="value"
                  startAngle={90} endAngle={-270}
                  isAnimationActive
                  animationBegin={300} animationDuration={1100}
                >
                  {quarterlyData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} stroke="none" opacity={entry.name === "Remaining" ? 0.25 : 1} />
                  ))}
                </Pie>
                <text x="42%" y="47%" textAnchor="middle" fill="#999"
                  fontSize={9} fontWeight={600} fontFamily="'Raleway',sans-serif" letterSpacing="1">
                  YTD
                </text>
                <text x="42%" y="57%" textAnchor="middle" fill="#c0392b"
                  fontSize={14} fontWeight={600} fontFamily="'Raleway',sans-serif">
                  ₦18.48T
                </text>
                <Tooltip content={<DonutTooltip />} />
                <Legend
                  iconType="circle" iconSize={7}
                  layout="vertical" align="right" verticalAlign="middle"
                  formatter={(value) => (
                    <span style={{ fontSize: 9, fontFamily: "'Raleway',sans-serif",
                      fontWeight: 600, color: "#888", letterSpacing: "0.04em" }}>
                      {value}
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── KPI morphed as table rows ──────────────────────────────────────── */}
      <div
        className="shrink-0 rounded-3xl overflow-hidden"
        style={{
          background: "#e0e0e0",
          boxShadow: "inset 4px 4px 10px #d4d4d4,inset -4px -4px 10px #ececec",
          padding: "12px 20px",
        }}
      >
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: "repeat(4,1fr)" }}
        >
          {metrics.map((m, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-0.5"
              style={{
                opacity:    rowsVisible[i] ? 1 : 0,
                transform:  rowsVisible[i] ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 400ms ${ease} ${D.rows[i]}ms, transform 400ms ${ease} ${D.rows[i]}ms`,
              }}
            >
              <span className="text-[9px] font-semibold uppercase tracking-wider" style={{ color: "#bbb" }}>
                {m.label}
              </span>
              <span className="text-[13px] font-semibold tabular-nums" style={{ color: m.color }}>
                {m.val}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
