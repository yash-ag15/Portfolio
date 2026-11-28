"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Opens `href` automatically after `delay` ms, showing a thin progress line.
 * Clicking anywhere (except a link) or pressing any key goes in right away.
 * Uses replace(), so the Back button doesn't bounce visitors through the intro again.
 */
export function AutoEnter({ href, delay = 3000 }: { href: string; delay?: number }) {
  const router = useRouter();
  const done = useRef(false);

  useEffect(() => {
    router.prefetch(href);
    const go = () => {
      if (done.current) return;
      done.current = true;
      router.replace(href);
    };
    const timer = window.setTimeout(go, delay);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab" || e.metaKey || e.ctrlKey || e.altKey) return;
      go();
    };
    const onPointer = (e: PointerEvent) => {
      if ((e.target as HTMLElement | null)?.closest("a, button")) return;
      go();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [href, delay, router]);

  return (
    <div className="auto-enter" aria-hidden="true">
      <span className="auto-enter-bar" style={{ animationDuration: `${delay}ms` }} />
    </div>
  );
}
