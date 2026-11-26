"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  value: number;
  suffix?: string;
}

/**
 * A stat number that is always correct without JavaScript.
 *
 * The server renders the final value, so the static HTML, slow connections,
 * crawlers and reduced-motion users all see the real number. The count-up
 * only runs when the number is still off-screen after hydration, so nobody
 * sees it flash back to 0.
 */
export default function StatCounter({ value, suffix = "" }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;

    let raf = 0;
    setDisplay(0);
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      setDisplay(value);
    };
  }, [value]);

  return (
    <div className="num" ref={ref}>
      <span aria-hidden="true">
        {display}
        {suffix && <em>{suffix}</em>}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </div>
  );
}
