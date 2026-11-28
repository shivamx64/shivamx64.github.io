"use client";

import { useEffect, useState } from "react";

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/** Live local time in Bengaluru, rendered as a technical readout. */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(timeFormatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      aria-label="Local time in Bengaluru, India"
      className="inline-flex items-baseline gap-1.5 tabular-nums"
    >
      <span className="inline-block min-w-[7ch]">{time ?? "--:--:--"}</span>
      <span className="text-muted-foreground">IST</span>
    </span>
  );
}
