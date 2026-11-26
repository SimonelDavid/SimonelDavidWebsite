"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryPhoto } from "@/content/bravetech";

interface Props {
  photos: GalleryPhoto[];
  /** Accessible name for the gallery and the viewer */
  label: string;
}

/**
 * Photo mosaic with a full-screen viewer.
 *
 * The viewer is a native <dialog>, so focus is trapped and Esc closes it.
 * Arrow keys and swipes move between photos; focus returns to the tile
 * that opened it.
 */
export default function PhotoGallery({ photos, label }: Props) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length]
  );

  // Open/close the dialog to match state.
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (index !== null && !dlg.open) {
      dlg.showModal();
      document.body.style.overflow = "hidden";
    } else if (index === null && dlg.open) {
      dlg.close();
    }
  }, [index]);

  // The dialog also closes itself on Esc; keep state, scroll and focus in sync.
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onClose = () => {
      document.body.style.overflow = "";
      setIndex(null);
      triggerRef.current?.focus();
    };
    dlg.addEventListener("close", onClose);
    return () => dlg.removeEventListener("close", onClose);
  }, []);

  const current = index === null ? null : photos[index];

  return (
    <>
      <ul className="forge-gallery" aria-label={label}>
        {photos.map((p, i) => (
          <li key={p.src} className={`fg-tile fg-${i + 1}`}>
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setIndex(i);
              }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes={i === 0 ? "(max-width:1000px) 100vw, 760px" : "(max-width:1000px) 50vw, 380px"}
                style={{ objectFit: "cover", objectPosition: p.focus ?? "50% 50%" }}
              />
              <span className="fg-cap" aria-hidden="true">
                {p.caption}
              </span>
              <span className="fg-zoom" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </span>
              <span className="sr-only">Open larger view</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="photo-dialog"
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          const end = e.changedTouches[0]?.clientX;
          touchX.current = null;
          if (start === null || end === undefined) return;
          if (Math.abs(end - start) > 50) step(end < start ? 1 : -1);
        }}
      >
        {current && (
          <figure>
            <div className={`pd-frame${loadedSrc === current.src ? " is-loaded" : ""}`}>
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="92vw"
                style={{ objectFit: "contain" }}
                onLoad={() => setLoadedSrc(current.src)}
              />
            </div>
            <figcaption>
              <span className="pd-count">
                {String((index ?? 0) + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
              {current.caption}
            </figcaption>
          </figure>
        )}
        <button type="button" className="pd-close" onClick={close}>
          Close <span aria-hidden="true">✕</span>
        </button>
        <button type="button" className="pd-nav pd-prev" onClick={() => step(-1)} aria-label="Previous photo">
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" className="pd-nav pd-next" onClick={() => step(1)} aria-label="Next photo">
          <span aria-hidden="true">→</span>
        </button>
      </dialog>
    </>
  );
}
