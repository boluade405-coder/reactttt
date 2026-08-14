import { useEffect, useState, useRef, useCallback, useMemo } from "react";
import { Maximize2 } from "lucide-react";
import KpiCard from "@/components/features/KpiCard";
import LiveClockBadge from "@/components/features/LiveCLockBadge";
import AnalyticsView from "@/components/features/AnalyticsView";
import InfoCardsView from "@/components/features/InfoCardsView";
import TaxCategoryView from "@/components/features/TaxCategoryView";
import SectorView from "@/components/features/SectorView";
import ForecastView from "@/components/features/ForecastView";
import ComplianceView from "@/components/features/ComplianceView";
import YoYView from "@/components/features/YoYView";
import { formatCurrency, MONTHLY_REVENUE, REVENUE_PERFORMANCE_ROWS, TAX_OFFICES } from "@/constants/data";

// ─── View names ────────────────────────────────────────────────────────────────
const VIEWS = [
  "kpi",
  "analytics",
  "taxcat",
  "sector",
  "forecast",
  "compliance",
  "yoy",
  "infocards",
] as const;
type ViewName = (typeof VIEWS)[number];

// ─── Hold durations ────────────────────────────────────────────────────────────
const HOLD: Record<ViewName, number> = {
  kpi:        8000,
  analytics:  8000,
  taxcat:     8000,
  sector:     8000,
  forecast:   8000,
  compliance: 8000,
  yoy:        8000,
  infocards: 40000,
};
const MORPH_MS = 850;

// ─── View labels ──────────────────────────────────────────────────────────────
const VIEW_LABELS: Record<ViewName, string> = {
  kpi:        "KPI Overview",
  analytics:  "Revenue Analytics",
  taxcat:     "Tax Categories",
  sector:     "Sector Breakdown",
  forecast:   "Revenue Forecast",
  compliance: "Compliance & Pipeline",
  yoy:        "Year-over-Year",
  infocards:  "Revenue Updates",
};

export default function KpiDashboard() {
  const [currentView, setCurrentView] = useState<ViewName>("kpi");
  const [isMorphing,  setIsMorphing]  = useState(false);
  const [keys, setKeys] = useState<Record<ViewName, number>>(
    Object.fromEntries(VIEWS.map(v => [v, 0])) as Record<ViewName, number>
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const enterFullscreen = useCallback(() => {
    const el = rootRef.current ?? document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen();
    else if ((el as any).webkitRequestFullscreen) (el as any).webkitRequestFullscreen();
    else if ((el as any).mozRequestFullScreen) (el as any).mozRequestFullScreen();
    else if ((el as any).msRequestFullscreen) (el as any).msRequestFullscreen();
  }, []);

  const schedule = useCallback((fn: () => void, delay: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(fn, delay);
  }, []);

  useEffect(() => {
    // Hold, then morph to next view
    schedule(() => {
      setIsMorphing(true);
      schedule(() => {
        const idx = VIEWS.indexOf(currentView);
        const next = VIEWS[(idx + 1) % VIEWS.length];
        setKeys(k => ({ ...k, [next]: k[next] + 1 }));
        setCurrentView(next);
        setIsMorphing(false);
      }, MORPH_MS);
    }, HOLD[currentView]);

    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [currentView, schedule]);

  // ── Derived container animation values ────────────────────────────────────
  const containerScale  = isMorphing ? "scale(0.98)" : "scale(1.0)";
  const containerRadius = isMorphing ? "28px" : "40px";
  const containerShadow = isMorphing
    ? "0 8px 24px rgba(0,0,0,0.12), inset 0 0 0 1px rgba(255,255,255,0.12)"
    : currentView === "kpi"
    ? "20px 20px 60px #bebebe, -20px -20px 60px #ffffff, inset 0 0 0 1px rgba(255,255,255,0.12)"
    : "0 24px 64px rgba(0,0,0,0.22), inset 0 0 0 1px rgba(255,255,255,0.12)";

  // ── Per-view layer visibility ──────────────────────────────────────────────
  const layerVisible = (view: ViewName) => !isMorphing && currentView === view;

  const layerStyle = (view: ViewName): React.CSSProperties => {
    const vis = currentView === view;
    const ease = "cubic-bezier(0.22,1,0.36,1)";
    return {
      position: "absolute",
      inset: 0,
      opacity: !isMorphing && vis ? 1 : 0,
      transform: isMorphing && vis
        ? "translateY(-20px) scale(0.95)"
        : !vis
        ? "translateY(28px) scale(0.96)"
        : "translateY(0) scale(1)",
      filter: isMorphing && vis ? "blur(4px)" : !vis ? "blur(6px)" : "blur(0px)",
      transition: `opacity ${MORPH_MS}ms ${ease}, transform ${MORPH_MS}ms ${ease}, filter ${MORPH_MS * 0.7}ms ease`,
      pointerEvents: (!isMorphing && vis) ? "auto" : "none",
      willChange: "opacity, transform, filter",
      overflow: "auto",
      WebkitOverflowScrolling: "touch",
    };
  };

  const isKpi = currentView === "kpi";

  const kpiData = useMemo(() => {
    const totalCollected = REVENUE_PERFORMANCE_ROWS.reduce((sum, row) => sum + row.collected, 0);
    const totalTarget = REVENUE_PERFORMANCE_ROWS.reduce((sum, row) => sum + row.target, 0);
    const avgAchievement = Math.round(
      REVENUE_PERFORMANCE_ROWS.reduce((sum, row) => sum + row.percent, 0) / REVENUE_PERFORMANCE_ROWS.length
    );
    const avgRisk = TAX_OFFICES.length
      ? TAX_OFFICES.reduce((sum, office) => sum + office.riskScore, 0) / TAX_OFFICES.length
      : 0;
    const activeOffices = TAX_OFFICES.filter((office) => office.achievedPercent >= 50).length;
    const topOffice = TAX_OFFICES.reduce(
      (top, office) => (office.collected > top.collected ? office : top),
      TAX_OFFICES[0]
    );
    const july = MONTHLY_REVENUE.find((item) => item.month === "Jul") ?? MONTHLY_REVENUE[MONTHLY_REVENUE.length - 1];

    return [
      {
        label: "Total YTD Collections",
        value: `₦${formatCurrency(totalCollected)}`,
        subValue: `Top office: ${topOffice?.shortName ?? "N/A"}`,
        badge: `${avgAchievement}% achieved`,
        badgeColor: "#27ae60",
        percentage: avgAchievement,
        progressColor: "#27ae60",
        accentColor: "#27ae60",
        trend: "up" as const,
        extraLines: [
          `Monthly July collection: ₦${formatCurrency((july.revenue ?? 0) * 1_000_000)}`,
          `Average office risk: ${avgRisk.toFixed(1)}%`,
        ],
      },
      {
        label: "Annual Revenue Target",
        value: `₦${formatCurrency(totalTarget)}`,
        subValue: `Goal across all offices`,
        badge: `${activeOffices}/${TAX_OFFICES.length} offices ≥ 50%`,
        badgeColor: "#eb984e",
        percentage: avgAchievement,
        progressColor: "#eb984e",
        accentColor: "#8b1a1a",
        trend: "up" as const,
        extraLines: [
          `Top performer: ${topOffice?.fullName ?? "N/A"}`,
          `YTD growth: ${topOffice?.ytdGrowth?.toFixed(1) ?? 0}%`,
        ],
      },
      {
        label: "Average Achievement",
        value: `${avgAchievement}%`,
        subValue: `YTD progress rate`,
        badge: `${TAX_OFFICES.length - activeOffices} offices below target`,
        badgeColor: "#c0392b",
        percentage: avgAchievement,
        progressColor: "#c0392b",
        accentColor: "#c0392b",
        trend: avgAchievement >= 50 ? ("up" as const) : ("down" as const),
        extraLines: [
          `Office avg risk: ${avgRisk.toFixed(1)}%`,
          `${TAX_OFFICES.length} office records updated`,
        ],
      },
      {
        label: "July Collections (MTD)",
        value: `₦${formatCurrency((july?.revenue ?? 0) * 1_000_000)}`,
        subValue: `Monthly target: ₦${formatCurrency((july?.target ?? 0) * 1_000_000)}`,
        badge: `${july?.revenue != null ? Math.round((july.revenue / (july.target || 1)) * 100) : 0}% of target`,
        badgeColor: "#3498db",
        percentage: july?.target ? Math.round((july.revenue / july.target) * 100) : 0,
        progressColor: "#3498db",
        accentColor: "#3498db",
        trend: (july?.revenue ?? 0) >= (july?.target ?? 0) ? ("up" as const) : ("down" as const),
        extraLines: [
          `Revenue target: ₦${formatCurrency((july?.target ?? 0) * 1_000_000)}`,
          `Current month: Jul`,
        ],
      },
    ];
  }, []);

  return (
    <div
      ref={rootRef}
      className="h-screen w-screen overflow-hidden flex items-center justify-center"
      style={{ background: "#d8d8d8", fontFamily: "'Raleway', sans-serif", padding: "16px" }}
    >
      <div
        className="w-full h-full flex flex-col relative overflow-hidden"
        style={{
          background: "#e0e0e0",
          borderRadius: containerRadius,
          boxShadow: containerShadow,
          transform: containerScale,
          transition: `
            border-radius ${MORPH_MS}ms cubic-bezier(0.22,1,0.36,1),
            box-shadow     ${MORPH_MS}ms cubic-bezier(0.22,1,0.36,1),
            transform      ${MORPH_MS}ms cubic-bezier(0.22,1,0.36,1)
          `,
          padding: "28px 28px 20px",
          willChange: "transform, border-radius, box-shadow",
        }}
      >
        {/* ── Page header ──────────────────────────────────────────────────── */}
        <div className="shrink-0 text-center mb-4 relative z-10">
          <button
            type="button"
            onClick={enterFullscreen}
            className="absolute right-0 top-0 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100"
          >
            <Maximize2 size={14} />
            Fullscreen
          </button>

          <p className="text-[9px] font-semibold tracking-widest mb-1" style={{ color: "#aaa", letterSpacing: "0.22em" }}>
            CURRENCY: NIGERIAN NAIRA (₦)
          </p>
          <h1 className="text-2xl font-semibold" style={{
            color: "#333", letterSpacing: "-0.5px",
            transform: isMorphing ? "translateY(-4px)" : "translateY(0)",
            opacity: isMorphing ? 0.6 : 1,
            transition: `transform ${MORPH_MS}ms cubic-bezier(0.22,1,0.36,1), opacity ${MORPH_MS}ms ease`,
          }}>
            Revenue Performance
          </h1>

          {/* Current view label */}
          <div style={{
            fontSize: "9px", fontWeight: 600, color: "#c0392b",
            letterSpacing: "0.2em", textTransform: "uppercase", marginTop: "3px",
            opacity: isMorphing ? 0 : 1,
            transition: `opacity 400ms ease`,
          }}>
            {VIEW_LABELS[currentView]}
          </div>

          <div className="mt-2 flex justify-center">
            <LiveClockBadge />
          </div>
        </div>

        {/* ── Content area ─────────────────────────────────────────────────── */}
        <div className="flex-1 min-h-0 relative">

          {/* KPI cards */}
          <div
            style={{
              ...layerStyle("kpi"),
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "1fr 1fr",
              gap: "20px",
            }}
          >
            {kpiData.map((card, i) => (
              <KpiCard key={i} {...card} animationDelay={i * 130} hideBorder={!isKpi || isMorphing} />
            ))}
          </div>

          {/* Analytics */}
          <div style={layerStyle("analytics")}>
            <AnalyticsView key={keys.analytics} visible={layerVisible("analytics")} />
          </div>

          {/* Tax Category */}
          <div style={layerStyle("taxcat")}>
            <TaxCategoryView key={keys.taxcat} visible={layerVisible("taxcat")} />
          </div>

          {/* Sector Breakdown */}
          <div style={layerStyle("sector")}>
            <SectorView key={keys.sector} visible={layerVisible("sector")} />
          </div>

          {/* Forecast */}
          <div style={layerStyle("forecast")}>
            <ForecastView key={keys.forecast} visible={layerVisible("forecast")} />
          </div>

          {/* Compliance */}
          <div style={layerStyle("compliance")}>
            <ComplianceView key={keys.compliance} visible={layerVisible("compliance")} />
          </div>

          {/* Year-over-Year */}
          <div style={layerStyle("yoy")}>
            <YoYView key={keys.yoy} visible={layerVisible("yoy")} />
          </div>

          {/* Revenue Updates (InfoCards) */}
          <div style={layerStyle("infocards")}>
            <InfoCardsView key={keys.infocards} visible={layerVisible("infocards")} />
          </div>
        </div>

        {/* ── Progress dots ─────────────────────────────────────────────────── */}
        <div className="shrink-0 mt-3 flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5">
            {VIEWS.map((view, i) => {
              const active = currentView === view;
              return (
                <div
                  key={i}
                  style={{
                    width: active ? "20px" : "5px",
                    height: "5px",
                    borderRadius: "3px",
                    background: active ? "#c0392b" : "#c8c8c8",
                    boxShadow: active
                      ? "2px 2px 5px rgba(192,57,43,0.35)"
                      : "inset 1px 1px 3px #b8b8b8",
                    transition: "all 0.4s cubic-bezier(0.22,1,0.36,1)",
                  }}
                />
              );
            })}
          </div>
          <p className="text-[9px] font-semibold tracking-widest" style={{ color: "#bbb", letterSpacing: "0.2em" }}>
            POWERED BY{" "}
            <span style={{ color: "#c0392b", fontWeight: 600 }}>RAD</span>
          </p>
        </div>
      </div>
    </div>
  );
}
