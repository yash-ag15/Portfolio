"use client";

import { useEffect, useState } from "react";

/** Live clock in your timezone, so visitors know when you're likely to reply. */
export function LocalTime({ timezone }: { timezone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: timezone });
    const update = () => setTime(fmt.format(new Date()));
    const first = setTimeout(update, 0);
    const id = setInterval(update, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [timezone]);

  return <time suppressHydrationWarning>{time ?? "--:--:--"}</time>;
}
