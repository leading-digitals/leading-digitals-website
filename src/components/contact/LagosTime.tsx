"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });

/** The current time in Lagos (WAT), updated every 20 seconds. Renders nothing until it is in the browser. */
export function LagosTime() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 20_000);
    return () => clearInterval(t);
  }, []);
  if (!now) return null;
  return <span className="lagos-time"><span className="lt-dot" aria-hidden="true" />{now} in Lagos <small>WAT</small></span>;
}
