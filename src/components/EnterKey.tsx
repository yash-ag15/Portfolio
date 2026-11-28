"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Pressing Enter anywhere on the landing page opens `href`. */
export function EnterKey({ href }: { href: string }) {
  const router = useRouter();

  useEffect(() => {
    router.prefetch(href);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      // Let focused links and buttons handle Enter themselves.
      if ((e.target as HTMLElement | null)?.closest("a, button, input, textarea")) return;
      router.push(href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [href, router]);

  return null;
}
