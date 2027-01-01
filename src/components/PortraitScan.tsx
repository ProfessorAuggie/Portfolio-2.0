"use client";

import Image from "next/image";
import { useId, useRef, useState, type PointerEvent } from "react";

import { HERO } from "@/data/portfolio";

export function PortraitScan({ hero = false }: { hero?: boolean }) {
  const hint = useId();
  const [position, setPosition] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const drag = useRef<{ start: number; moved: boolean } | null>(null);
  const amount = preview ?? position;

  function move(event: PointerEvent<HTMLButtonElement>) {
    if (!ready) return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const percent = Math.round(100 * (event.clientX - left) / width);
    const value = Math.min(100, Math.max(0, percent));
    if (drag.current) {
      if (Math.abs(event.clientX - drag.current.start) > 5) drag.current.moved = true;
      if (drag.current.moved) {
        setPreview(null);
        setPosition(value);
      }
    } else if (event.pointerType === "mouse" && position === 0) {
      setPreview(value);
    }
  }

  // The hero shows the central 210 units of the 360-wide field image.
  const split = hero ? (80 + 2.1 * amount) / 3.6 : amount;

  return (
    <div className={hero ? "hero-portrait" : "field-portrait"}>
      <span className="sr-only" id={hint}>
        Hover or drag to scan. Tap or press Enter to toggle. Use arrow keys to adjust.
      </span>
      <button
        type="button"
        className="scan-frame"
        aria-label={position === 100 ? "Show original portrait" : "Reveal skeleton portrait"}
        disabled={!ready}
        aria-describedby={hint}
        onKeyDown={event => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
          event.preventDefault();
          setPreview(null);
          if (event.key === "Home") setPosition(0);
          else if (event.key === "End") setPosition(100);
          else setPosition(value => Math.max(0, Math.min(100, value + (event.key === "ArrowRight" ? 10 : -10))));
        }}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { start: event.clientX, moved: false };
        }}
        onPointerMove={move}
        onPointerLeave={() => setPreview(null)}
        onPointerCancel={() => { drag.current = null; setPreview(null); }}
        onPointerUp={() => setPreview(null)}
        onClick={event => {
          if (event.detail === 0 || !drag.current?.moved) {
            setPosition(position === 100 ? 0 : 100);
          }
          drag.current = null;
          setPreview(null);
        }}
      >
        <span className="scan-layers">
          <Image src="/images/vaibhav-field.webp" alt={`${HERO.name} outdoors`} fill priority={hero} draggable={false}
            sizes={hero ? "(min-width: 1024px) 700px, 100vw" : "(max-width: 1024px) 100vw, 40vw"} className="scan-photo" />
          {!failed && (
            <Image src="/images/vaibhav-scan.svg" fill unoptimized loading="eager" alt="" draggable={false}
              onLoad={() => setReady(true)} onError={() => setFailed(true)}
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} />
          )}
          {amount > 0 && amount < 100 && (
            <span className="scan-line" style={{ left: split + "%" }} />
          )}
        </span>
      </button>
    </div>
  );
}
