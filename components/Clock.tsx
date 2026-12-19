"use client";

import { useEffect, useState } from "react";

const format = () =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" }).format(new Date());

// Rendered only after mount, so server and client HTML always match.
export default function Clock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    setTime(format());
    const id = setInterval(() => setTime(format()), 15_000);
    return () => clearInterval(id);
  }, []);
  return <time aria-label={time ? `Local time in İzmir: ${time}` : undefined}>{time ?? "--:--"} GMT+3</time>;
}
