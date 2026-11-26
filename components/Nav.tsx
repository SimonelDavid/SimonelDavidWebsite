"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "pillars", label: "Practice" },
  { id: "timeline", label: "Timeline" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "projects", label: "Projects" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const close = () => setOpen(false);

  // Highlight the link for the section crossing the middle of the viewport.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          if (e.isIntersecting) setActive(id);
          else setActive((cur) => (cur === id ? null : cur));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="primary">
      <a className="nav-mark" href="#top" onClick={close}>
        <span className="glyph" /> Simonel David
      </a>
      <div className="nav-links">
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={close}
            className={active === id ? "active" : undefined}
            aria-current={active === id ? "location" : undefined}
          >
            {label}
          </a>
        ))}
      </div>
      <a className="nav-cta" href="#contact">Get in touch</a>
      <button
        className="nav-toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
      </button>
    </nav>
  );
}
