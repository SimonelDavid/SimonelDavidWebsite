"use client";

import { useEffect, useState } from "react";

/** Previous/next buttons for a horizontally scrolling rail (mouse users without a trackpad). */
export default function RailControls({ targetId, label }: { targetId: string; label: string }) {
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const rail = document.getElementById(targetId);
    if (!rail) return;
    const update = () => {
      setAtStart(rail.scrollLeft <= 4);
      setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4);
    };
    update();
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      rail.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);

  const go = (dir: 1 | -1) => {
    const rail = document.getElementById(targetId);
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>(":scope > *");
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const distance = card ? card.offsetWidth + gap : rail.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: dir * distance, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="rail-controls" role="group" aria-label={label}>
      <button type="button" onClick={() => go(-1)} disabled={atStart} aria-controls={targetId} aria-label="Previous">
        <span aria-hidden="true">←</span>
      </button>
      <button type="button" onClick={() => go(1)} disabled={atEnd} aria-controls={targetId} aria-label="Next">
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
