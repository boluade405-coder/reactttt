import { useEffect, useState } from "react";

export interface ClockState {
  dateStr: string;
  timeStr: string;
}

export function useLiveClock(): ClockState {
  const [clock, setClock] = useState<ClockState>(getFormatted());

  function getFormatted(): ClockState {
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).toUpperCase();
    const timeStr = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    return { dateStr, timeStr };
  }

  useEffect(() => {
    const id = setInterval(() => {
      setClock(getFormatted());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return clock;
}
