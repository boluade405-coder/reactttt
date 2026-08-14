import { KpiCardData } from "../../types/kpi";
import { useEffect, useRef, useState, useCallback } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

// ─── Sparkline data per card (6-month trend) ─────────────────────────────────
const sparklines: Record<string, number[]> = {
  "Total YTD Collections": [13.87, 15.42, 16.27, 16.98, 17.68, 18.48],
  "July Collections (MTD)": [2.80, 3.10, 2.60, 3.50, 3.20, 3.28],
  "Annual Target": [38.5, 39.1, 39.8, 40.0, 40.4, 40.71],
  "July Target": [3.1, 3.2, 3.28, 3.33, 3.36, 3.39],
};

// ─── Sparkline SVG ──────────────────────────────────────────────────
function Sparkline({ data, color, visible }: { data: number[]; color: string; visible: boolean }) {
  const W = 90; const H = 28;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - ((v - min) / range) * (H - 4) - 2;
    return `${x},${y}`;
  });
  const pathD = `M ${pts.join(" L ")}`;
  const areaD = `M ${pts[0]} L ${pts.join(" L ")} L ${W},${H} L 0,${H} Z`;

  return (
    <svg width={W} height={H} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`sg-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.25} />
          <stop offset="100%" stopColor={color} stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#sg-${color.replace("#", "")})`}
        style={{ opacity: visible ? 1 : 0, transition: "opacity 0.8s ease 0.4s" }} />
      <path d={pathD} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
        style={{
          strokeDasharray: 200,
          strokeDashoffset: visible ? 0 : 200,
          transition: "stroke-dashoffset 1.2s cubic-bezier(0.22,1,0.36,1) 0.3s",
          opacity: 0.85,
        }} />
      {/* Last dot */}
      <circle cx={W} cy={parseFloat(pts[pts.length - 1].split(",")[1])} r={3}
        fill={color} style={{ opacity: visible ? 1 : 0, transition: "opacity 0.4s ease 1.2s" }} />
    </svg>
  );
}

// ─── Count-up hook ────────────────────────────────────────────────────────────
function useCountUp(target: number, duration: number = 1800, start: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function formatValue(raw: string, animated: number): string {
  const match = raw.match(/^(₦)([\d.]+)([TBMKk]?)$/);
  if (!match) return raw;
  const [, prefix, , suffix] = match;
  const target = parseFloat(match[2]);
  if (target === 0) return `${prefix}0`;
  const ratio = animated / target;
  const display = target * ratio;
  const formatted = display % 1 === 0 ? display.toFixed(0) : display.toFixed(2);
  return `${prefix}${formatted}${suffix}`;
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface KpiCardProps extends KpiCardData {
  animationDelay?: number;
  hideBorder?: boolean;
}

// ─── Trend icon ───────────────────────────────────────────────────────────────
const TrendIcon = ({ trend }: { trend?: "up" | "down" | "neutral" }) => {
  if (!trend || trend === "neutral")
    return <Minus size={11} strokeWidth={2.5} style={{ color: "#bbb" }} />;
  if (trend === "up")
    return <TrendingUp size={11} strokeWidth={2.5} style={{ color: "#27ae60" }} />;
  return <TrendingDown size={11} strokeWidth={2.5} style={{ color: "#c0392b" }} />;
};

// ─── Ring progress ────────────────────────────────────────────────────────────
function RingProgress({ pct, color, visible }: { pct: number; color: string; visible: boolean }) {
  const R = 18; const C = 2 * Math.PI * R;
  const offset = C - (visible ? Math.min(pct, 100) / 100 : 0) * C;
  return (
    <svg width={44} height={44} style={{ flexShrink: 0 }}>
      <circle cx={22} cy={22} r={R} fill="none" stroke="#d4d4d4" strokeWidth={4}
        style={{ filter: "drop-shadow(1px 1px 2px #c8c8c8)" }} />
      <circle cx={22} cy={22} r={R} fill="none" stroke={color} strokeWidth={4}
        strokeLinecap="round" strokeDasharray={C} strokeDashoffset={offset}
        transform="rotate(-90 22 22)"
        style={{ transition: `stroke-dashoffset 1.4s cubic-bezier(0.22,1,0.36,1) 0.5s`,
          filter: `drop-shadow(0 0 3px ${color}88)` }} />
      <text x={22} y={26} textAnchor="middle" fontSize={8} fontWeight={600}
        fontFamily="'Raleway',sans-serif" fill={color}>
        {Math.round(pct)}%
      </text>
    </svg>
  );
}

// ─── Main card ────────────────────────────────────────────────────────────────
export default function KpiCard({
  label,
  value,
  subValue,
  badge,
  badgeColor,
  percentage,
  progressColor,
  extraLines,
  note,
  accentColor = "#c0392b",
  trend,
  animationDelay = 0,
  hideBorder = false,
}: KpiCardProps) {
  const [visible, setVisible]           = useState(false);
  const [countStarted, setCountStarted] = useState(false);
  const [hovered, setHovered]           = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const numericMatch  = value.match(/^₦([\d.]+)([TBMKk]?)$/);
  const numericTarget = numericMatch ? parseFloat(numericMatch[1]) : 0;
  const animatedNum   = useCountUp(numericTarget, 1800, countStarted);

  const displayValue = countStarted && numericMatch
    ? formatValue(value, animatedNum)
    : value;

  const [numScale, setNumScale] = useState(1);
  const pulseNumber = useCallback(() => {
    setNumScale(1.15);
    setTimeout(() => setNumScale(1.0), 440);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
      setTimeout(() => {
        setCountStarted(true);
        pulseNumber();
      }, 200);
    }, animationDelay);
    return () => clearTimeout(timer);
  }, [animationDelay, pulseNumber]);

  const ease = "cubic-bezier(0.22,1,0.36,1)";

  const getTransform = () => {
    if (!visible) return "translateY(36px) scale(0.94)";
    if (hovered)  return "translateY(-10px) scale(1.015)";
    return "translateY(0) scale(1)";
  };

  const getBoxShadow = () => {
    if (hideBorder) return "none";
    if (hovered)
      return `inset 14px 14px 36px #cacaca, inset -14px -14px 36px #f6f6f6,
              0 20px 48px rgba(0,0,0,0.13)`;
    return "18px 18px 52px #c8c8c8, -18px -18px 52px #f8f8f8";
  };

  const sparkData = sparklines[label] ?? [1, 1.1, 1.05, 1.2, 1.15, 1.3];

  return (
    <div
      ref={cardRef}
      className="flex flex-col"
      style={{
        fontFamily: "'Raleway', sans-serif",
        width: "100%",
        height: "100%",
        borderRadius: "36px",
        background: "#e0e0e0",
        boxShadow: getBoxShadow(),
        opacity: visible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity 0.55s ${ease}, transform 0.5s ${ease}, box-shadow 0.4s ease`,
        cursor: "pointer",
        overflow: "hidden",
        position: "relative",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Accent top strip ──────────────────────────────────────────────── */}
      <div style={{
        position: "absolute", top: 0, left: "18%", right: "18%", height: "3px",
        borderRadius: "0 0 6px 6px",
        background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
        opacity: hideBorder ? 0 : visible ? 0.75 : 0,
        transition: `opacity 0.5s ease ${animationDelay + 300}ms`,
      }} />

      {/* ── Inner padding container ───────────────────────────────────────── */}
      <div className="flex flex-col h-full overflow-auto min-h-0" style={{ padding: "24px 24px 20px", WebkitOverflowScrolling: "touch" }}>

        {/* ── Header row ────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between shrink-0 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            {/* Trend icon bubble */}
            <div style={{
              width: "28px", height: "28px", borderRadius: "50%",
              background: "#e0e0e0",
              boxShadow: "4px 4px 9px #d0d0d0, -4px -4px 9px #f0f0f0",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <TrendIcon trend={trend} />
            </div>
            <span style={{
              fontSize: "10px", fontWeight: 600, color: "#999",
              letterSpacing: "0.13em", textTransform: "uppercase", lineHeight: 1.2,
            }}>
              {label}
            </span>
          </div>

          {/* Badge */}
          {badge !== undefined && (
            <span style={{
              fontSize: "9px", fontWeight: 600, borderRadius: "20px",
              padding: "4px 10px", background: badgeColor ?? "#f5a623", color: "#fff",
              letterSpacing: "0.06em", boxShadow: `2px 2px 8px ${(badgeColor ?? "#f5a623")}55`,
              whiteSpace: "nowrap", flexShrink: 0,
            }}>
              {badge}
            </span>
          )}
        </div>

        {/* ── Value zone (inset data well) ──────────────────────────────── */}
        <div style={{
          flex: 1,
          borderRadius: "22px",
          background: "#e0e0e0",
          boxShadow: "inset 7px 7px 16px #d0d0d0, inset -7px -7px 16px #f0f0f0",
          padding: "16px 18px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          marginBottom: "16px",
          overflow: "hidden",
          position: "relative",
        }}>
          {/* Top: value + ring side by side */}
          <div className="flex items-start justify-between">
            <div style={{ flex: 1 }}>
              {/* Main value */}
              <div style={{
                fontWeight: 600, lineHeight: 1, color: accentColor,
                fontSize: displayValue.length > 9 ? "1.8rem" : displayValue.length > 7 ? "2.1rem" : "2.4rem",
                letterSpacing: "-1.5px",
                transform: `scale(${numScale})`,
                transformOrigin: "left center",
                transition: `transform 0.44s ${ease}`,
                fontVariantNumeric: "tabular-nums",
              }}>
                {displayValue}
              </div>

              {/* Sub-value */}
              {subValue && (
                <div style={{
                  fontSize: "9px", fontWeight: 600, color: "#c0c0c0",
                  letterSpacing: "0.03em", marginTop: "4px",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  maxWidth: "130px",
                }}>
                  {subValue}
                </div>
              )}
            </div>

            {/* Ring progress (if percentage exists) */}
            {percentage !== undefined && (
              <RingProgress pct={percentage} color={progressColor ?? accentColor} visible={visible} />
            )}
          </div>

          {/* Sparkline */}
          <div style={{ marginTop: "10px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <Sparkline data={sparkData} color={accentColor} visible={visible} />
            {/* Mini YoY delta */}
            <div style={{ textAlign: "right", paddingLeft: "8px" }}>
              <div style={{ fontSize: "9px", fontWeight: 600, color: "#c0c0c0", letterSpacing: "0.06em", textTransform: "uppercase" }}>6-mo</div>
              <div style={{
                fontSize: "10px", fontWeight: 600,
                color: trend === "down" ? "#c0392b" : trend === "neutral" ? "#aaa" : "#27ae60",
              }}>
                {trend === "up" ? "↑" : trend === "down" ? "↓" : "—"} YTD
              </div>
            </div>
          </div>

          {/* Extra lines */}
          {extraLines && extraLines.length > 0 && (
            <div style={{ marginTop: "10px", borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: "8px" }}>
              {extraLines.map((line, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "9px", fontWeight: 600, color: "#bbb", letterSpacing: "0.08em", textTransform: "uppercase" }}>{line.label}</span>
                  <span style={{ fontSize: "10px", fontWeight: 600, color: "#777" }}>{line.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Flat progress bar (if no ring, e.g. zero %) ───────────────── */}
        {percentage !== undefined && percentage === 0 && (
          <div className="shrink-0 mb-3">
            <div className="flex justify-between items-center" style={{ marginBottom: "7px" }}>
              <span style={{ fontSize: "9px", fontWeight: 600, color: "#bbb", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Target Progress
              </span>
              <span style={{ fontSize: "11px", fontWeight: 600, color: progressColor ?? accentColor }}>
                {percentage.toFixed(1)}%
              </span>
            </div>
            <div style={{
              height: "7px", borderRadius: "10px", background: "#d8d8d8",
              boxShadow: "inset 3px 3px 7px #c8c8c8, inset -3px -3px 7px #ececec", overflow: "hidden",
            }}>
              <div style={{
                height: "100%", borderRadius: "10px",
                width: visible ? `${Math.max(percentage, 0.5)}%` : "0%",
                background: `linear-gradient(90deg, ${progressColor ?? accentColor}cc, ${progressColor ?? accentColor})`,
                boxShadow: `0 0 8px ${(progressColor ?? accentColor)}88`,
                transition: `width 1.4s ${ease} ${animationDelay + 350}ms`,
              }} />
            </div>
          </div>
        )}

        {/* ── Bottom note ───────────────────────────────────────────────── */}
        {note && (
          <div style={{
            fontSize: "8px", fontWeight: 600, color: "#c8c8c8",
            letterSpacing: "0.06em", display: "flex", alignItems: "center", gap: "4px",
          }}>
            <span>⏱</span><span>{note}</span>
          </div>
        )}
      </div>
    </div>
  );
}
