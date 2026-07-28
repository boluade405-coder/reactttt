import { useLiveClock } from "@/hooks/useLiveClock";
import { useEffect, useState } from "react";

export default function LiveClockBadge() {
  const { dateStr, timeStr } = useLiveClock();
  const [visible, setVisible] = useState(true);
  const [displayTime, setDisplayTime] = useState(timeStr);

  // Fade-out → update → fade-in on every second tick
  useEffect(() => {
    setVisible(false);
    const swap = setTimeout(() => {
      setDisplayTime(timeStr);
      setVisible(true);
    }, 150);
    return () => clearTimeout(swap);
  }, [timeStr]);

  return (
    <div
      className="inline-flex flex-col items-center gap-[2px] px-5 py-2 rounded-full"
      style={{
        background: "#e0e0e0",
        boxShadow: "6px 6px 14px #bebebe, -6px -6px 14px #ffffff",
      }}
    >
      <span
        className="text-[9px] font-semibold tracking-widest"
        style={{ color: "#aaa", letterSpacing: "0.18em" }}
      >
        {dateStr}
      </span>
      <span
        className="text-[13px] font-semibold tabular-nums"
        style={{
          color: "#666",
          letterSpacing: "0.05em",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.15s ease",
        }}
      >
        {displayTime}
      </span>
    </div>
  );
}
