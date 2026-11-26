"use client";

import { useEffect, useRef, useState } from "react";

const FILTERS = [
  { id: "all", label: "All", noun: "entries" },
  { id: "roles", label: "Roles", noun: "roles" },
  { id: "recognition", label: "Recognition", noun: "recognition entries" },
  { id: "education", label: "Education", noun: "education entries" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

/**
 * Filter chips for the timeline. Each timeline block is wrapped in
 * `.tl-group[data-group]`; the chosen filter is written to the wrapper's
 * `data-filter` attribute and CSS hides the other groups. Without
 * JavaScript the bar is hidden and everything stays visible.
 */
export default function TimelineFilter({ targetId }: { targetId: string }) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<FilterId>("all");
  const [counts, setCounts] = useState<Partial<Record<FilterId, number>>>({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    const wrap = document.getElementById(targetId);
    if (!wrap) return;
    const count = (group?: string) =>
      wrap.querySelectorAll(group ? `.tl-group[data-group="${group}"] .tl-item` : ".tl-item").length;
    setCounts({ all: count(), roles: count("roles"), recognition: count("recognition"), education: count("education") });
  }, [targetId]);

  const choose = (id: FilterId) => {
    const wrap = document.getElementById(targetId);
    if (!wrap || id === filter) return;

    // Measure before the list changes height: if the reader is deep in the
    // list, put its top back under the sticky bar afterwards. An instant jump,
    // because a smooth scroll gets cancelled while the page height changes.
    const offset = (barRef.current?.offsetHeight ?? 0) + 110;
    const target = wrap.getBoundingClientRect().top + window.scrollY - offset;
    const jumpBack = window.scrollY > target;

    setFilter(id);
    wrap.dataset.filter = id;
    const groups = Array.from(wrap.querySelectorAll<HTMLElement>(".tl-group"));
    const first = groups.find((g) => id === "all" || g.dataset.group === id);
    groups.forEach((g) => g.classList.toggle("is-first", g === first));

    const f = FILTERS.find((x) => x.id === id)!;
    const n = counts[id];
    setMessage(n === undefined ? `Showing ${f.noun}` : `Showing ${n} ${f.noun}`);

    if (jumpBack) window.scrollTo({ top: target, behavior: "instant" });
  };

  return (
    <div className="tl-filter" ref={barRef} role="group" aria-label="Filter the timeline">
      {FILTERS.map((f) => (
        <button
          key={f.id}
          type="button"
          aria-pressed={filter === f.id}
          aria-controls={targetId}
          onClick={() => choose(f.id)}
        >
          {f.label}
          {counts[f.id] !== undefined && <span className="count">{counts[f.id]}</span>}
        </button>
      ))}
      <p className="sr-only" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
