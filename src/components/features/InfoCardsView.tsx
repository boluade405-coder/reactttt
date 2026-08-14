import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, AlertCircle, Target, BarChart2, Zap } from "lucide-react";

// ─── Revenue update card data ─────────────────────────────────────────────────
const infoCards = [
  {
    id: 0,
    title: "YTD Milestone Reached",
    subtitle: "Total Collections 2026",
    value: "₦18.48T",
    change: "+12.4% vs 2025",
    changePositive: true,
    description:
      "Nigeria Revenue Service has collected ₦18,477,306,784,495 year-to-date, representing 45.4% progress toward the ₦40.71T annual target.",
    tag: "YTD UPDATE",
    tagColor: "#c0392b",
    icon: TrendingUp,
    imageUrl:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=480&q=80&auto=format&fit=crop",
    imageAlt: "Financial growth chart with data analytics dashboard",
  },
  {
    id: 1,
    title: "Q2 Collections Closed",
    subtitle: "April – June 2026",
    value: "₦9.98T",
    change: "54% of YTD",
    changePositive: true,
    description:
      "Second quarter delivered ₦9.98T, surpassing Q1 collections of ₦8.5T by 17.4%. June alone contributed ₦3.28T, the highest single-month figure.",
    tag: "QUARTERLY",
    tagColor: "#2980b9",
    icon: BarChart2,
    imageUrl:
      "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=480&q=80&auto=format&fit=crop",
    imageAlt: "Bar graph revenue performance quarterly data analysis",
  },
  {
    id: 2,
    title: "July Target Alert",
    subtitle: "MTD Collections",
    value: "₦0 / ₦3.39T",
    change: "0.0% of Target",
    changePositive: false,
    description:
      "July month-to-date collections stand at ₦0 against a ₦3.39T target. Monitoring for incoming remittances expected in the first business week.",
    tag: "LIVE ALERT",
    tagColor: "#e67e22",
    icon: AlertCircle,
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=480&q=80&auto=format&fit=crop",
    imageAlt: "Government revenue monitoring alert dashboard analysis",
  },
  {
    id: 3,
    title: "Annual Target Progress",
    subtitle: "₦40.71T Goal",
    value: "₦22.23T",
    change: "Remaining to target",
    changePositive: false,
    description:
      "With ₦22.23T remaining to the annual target, an average monthly collection of ₦3.70T is required across the remaining six months to hit ₦40.71T.",
    tag: "FORECAST",
    tagColor: "#8e44ad",
    icon: Target,
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=480&q=80&auto=format&fit=crop",
    imageAlt: "Strategic financial target planning revenue forecast government",
  },
  {
    id: 4,
    title: "Peak Month Record",
    subtitle: "June 2026 Performance",
    value: "₦3.28T",
    change: "Best month YTD",
    changePositive: true,
    description:
      "June 2026 set the highest single-month collection record at ₦3.28T. Sustained at this rate, the annual target remains achievable.",
    tag: "RECORD",
    tagColor: "#27ae60",
    icon: Zap,
    imageUrl:
      "https://images.unsplash.com/photo-1543286386-2e659306cd6c?w=480&q=80&auto=format&fit=crop",
    imageAlt: "Revenue performance peak record achievement finance data",
  },
];

interface InfoCardItemProps {
  card: (typeof infoCards)[0];
  visible: boolean;
  delay: number;
  activeIndex: number;
}

function InfoCardItem({ card, visible, delay, activeIndex }: InfoCardItemProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFaded, setImgFaded] = useState(false);
  const Icon = card.icon;
  const ease = "cubic-bezier(0.22,1,0.36,1)";

  // Stagger image fade-in slightly after card entrance
  useEffect(() => {
    if (!visible) { setImgFaded(false); return; }
    const t = setTimeout(() => setImgFaded(true), delay + 200);
    return () => clearTimeout(t);
  }, [visible, delay]);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(28px) scale(0.96)",
        filter: visible ? "blur(0px)" : "blur(6px)",
        transition: `opacity 600ms ${ease} ${delay}ms, transform 600ms ${ease} ${delay}ms, filter 400ms ease ${delay}ms`,
        willChange: "opacity, transform, filter",
        borderRadius: "28px",
        background: "#e0e0e0",
        boxShadow: "12px 12px 32px #d0d0d0, -12px -12px 32px #f0f0f0",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Raleway', sans-serif",
        height: "100%",
        minWidth: "260px",
      }}
    >
      {/* Image section */}
      <div
        style={{
          position: "relative",
          height: "110px",
          overflow: "hidden",
          flexShrink: 0,
          background: "#d8d8d8",
        }}
      >
        <img
          src={card.imageUrl}
          alt={card.imageAlt}
          onLoad={() => setImgLoaded(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: imgLoaded && imgFaded ? 1 : 0,
            transform: imgLoaded && imgFaded ? "scale(1)" : "scale(1.08)",
            transition: `opacity 700ms ${ease}, transform 800ms ${ease}`,
          }}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(224,224,224,0) 40%, rgba(224,224,224,0.85) 100%)",
          }}
        />
        {/* Tag chip */}
        <div
          style={{
            position: "absolute",
            top: "10px",
            left: "12px",
            background: card.tagColor,
            color: "#fff",
            fontSize: "8px",
            fontWeight: 600,
            letterSpacing: "0.12em",
            padding: "3px 8px",
            borderRadius: "20px",
            boxShadow: "2px 2px 8px rgba(0,0,0,0.25)",
          }}
        >
          {card.tag}
        </div>
        {/* Icon badge */}
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            right: "12px",
            background: "#e0e0e0",
            borderRadius: "50%",
            width: "32px",
            height: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "4px 4px 10px #bebebe, -4px -4px 10px #f4f4f4",
          }}
        >
          <Icon size={14} strokeWidth={2.5} style={{ color: card.tagColor }} />
        </div>
      </div>

      {/* Content section */}
      <div style={{ padding: "14px 16px 16px", flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
        {/* Subtitle */}
        <span
          style={{
            fontSize: "8px",
            fontWeight: 600,
            letterSpacing: "0.16em",
            color: "#bbb",
            textTransform: "uppercase",
          }}
        >
          {card.subtitle}
        </span>

        {/* Title + Value row */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "6px" }}>
          <h3
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#444",
              lineHeight: 1.3,
              margin: 0,
              flex: 1,
            }}
          >
            {card.title}
          </h3>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: card.tagColor,
                letterSpacing: "-0.3px",
                lineHeight: 1.1,
              }}
            >
              {card.value}
            </div>
          </div>
        </div>

        {/* Change indicator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          {card.changePositive ? (
            <TrendingUp size={10} strokeWidth={2.5} style={{ color: "#27ae60" }} />
          ) : (
            <TrendingDown size={10} strokeWidth={2.5} style={{ color: "#c0392b" }} />
          )}
          <span
            style={{
              fontSize: "9px",
              fontWeight: 600,
              color: card.changePositive ? "#27ae60" : "#c0392b",
              letterSpacing: "0.04em",
            }}
          >
            {card.change}
          </span>
        </div>

        {/* Divider line (neumorphic inset) */}
        <div
          style={{
            height: "1px",
            borderRadius: "1px",
            background: "transparent",
            boxShadow: "inset 0 1px 2px #d0d0d0, inset 0 -1px 2px #f0f0f0",
          }}
        />

        {/* Description */}
        <p
          style={{
            fontSize: "9px",
            fontWeight: 500,
            color: "#999",
            lineHeight: 1.6,
            margin: 0,
            flex: 1,
          }}
        >
          {card.description}
        </p>
      </div>
    </div>
  );
}

// ─── Scrolling ticker strip ────────────────────────────────────────────────────
function RevenueTicker({ visible }: { visible: boolean }) {
  const items = [
    "YTD: ₦18.48T collected",
    "Annual Target: ₦40.71T",
    "Completion: 45.4%",
    "Remaining: ₦22.23T",
    "July MTD: ₦0",
    "July Target: ₦3.39T",
    "Peak Month (Jun): ₦3.28T",
    "Q1 Total: ₦8.50T",
    "Q2 Total: ₦9.98T",
  ];
  const ease = "cubic-bezier(0.22,1,0.36,1)";
  return (
    <div
      style={{
        overflow: "hidden",
        borderRadius: "20px",
        background: "#e0e0e0",
        boxShadow: "inset 4px 4px 10px #d4d4d4, inset -4px -4px 10px #ececec",
        padding: "6px 0",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(10px)",
        transition: `opacity 400ms ${ease} 500ms, transform 400ms ${ease} 500ms`,
      }}
    >
      <div
        className="ticker-track"
        style={{
          display: "flex",
          gap: "0",
          width: "max-content",
          animation: "ticker-scroll 22s linear infinite",
        }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            style={{
              fontSize: "9px",
              fontWeight: 600,
              color: i % 2 === 0 ? "#c0392b" : "#888",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "0 20px",
              whiteSpace: "nowrap",
            }}
          >
            {item}
            <span style={{ color: "#d0d0d0", marginLeft: "20px" }}>•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
interface InfoCardsViewProps {
  visible: boolean;
}

export default function InfoCardsView({ visible }: InfoCardsViewProps) {
  // Cycle through featured card spotlight (highlight one card every 2s)
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(false);
  const ease = "cubic-bezier(0.22,1,0.36,1)";

  useEffect(() => {
    if (!visible) {
      setCardsVisible(false);
      return;
    }
    const t = setTimeout(() => setCardsVisible(true), 80);
    return () => clearTimeout(t);
  }, [visible]);

  // Inner loop: spotlight cycles every 2.2s while panel is visible
  useEffect(() => {
    if (!visible) { setSpotlightIdx(0); return; }
    const id = setInterval(() => {
      setSpotlightIdx((i) => (i + 1) % infoCards.length);
    }, 2200);
    return () => clearInterval(id);
  }, [visible]);

  // Display only 4 cards at a time; shift window based on spotlight
  const windowStart = Math.floor(spotlightIdx / 4) * 4 % infoCards.length;
  const visibleCards = [
    infoCards[windowStart % infoCards.length],
    infoCards[(windowStart + 1) % infoCards.length],
    infoCards[(windowStart + 2) % infoCards.length],
    infoCards[(windowStart + 3) % infoCards.length],
  ];
  
  return (
    <div
      className="w-full h-full flex flex-col gap-4 overflow-hidden"
      style={{ fontFamily: "'Raleway', sans-serif", padding: "0" }}
    >
      {/* ── Section header ──────────────────────────────────────────────────── */}
      <div
        className="shrink-0 flex items-center justify-between"
        style={{
          opacity: cardsVisible ? 1 : 0,
          transform: cardsVisible ? "translateY(0)" : "translateY(-16px)",
          transition: `opacity 350ms ${ease} 60ms, transform 350ms ${ease} 60ms`,
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="text-[11px] font-semibold uppercase tracking-widest"
            style={{ color: "#999", letterSpacing: "0.18em" }}
          >
            Revenue Updates
          </span>
          <span
            className="text-[8px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: "#c0392b", color: "#fff", letterSpacing: "0.06em" }}
          >
            LIVE
          </span>
        </div>
        {/* Progress dots for spotlight */}
        <div className="flex items-center gap-1.5">
          {infoCards.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === spotlightIdx ? "16px" : "5px",
                height: "5px",
                borderRadius: "3px",
                background: i === spotlightIdx ? "#c0392b" : "#ccc",
                boxShadow: i === spotlightIdx ? "1px 1px 4px rgba(192,57,43,0.35)" : "inset 1px 1px 3px #b8b8b8",
                transition: "all 0.4s cubic-bezier(0.22,1,0.36,1)",
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Cards grid ──────────────────────────────────────────────────────── */}
      <div
        className="flex-1 min-h-0"
        style={{ overflowX: "auto", paddingBottom: "6px" }}
      >
        <div
          className="h-full grid gap-4"
          style={{ gridTemplateColumns: "repeat(4, minmax(260px, 1fr))", minWidth: "1024px" }}
        >
          {visibleCards.map((card, i) => (
            <InfoCardItem
              key={`${card.id}-${windowStart}`}
              card={card}
              visible={cardsVisible}
              delay={80 + i * 90}
              activeIndex={spotlightIdx}
            />
          ))}
        </div>
      </div>

      {/* ── Scrolling ticker ────────────────────────────────────────────────── */}
      <RevenueTicker visible={cardsVisible} />
    </div>
  );
}
