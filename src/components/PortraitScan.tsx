"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { ScanLine } from "lucide-react";
import { HERO } from "@/data/portfolio";

export function PortraitScan({ hero = false }: { hero?: boolean }) {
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

  return (
    <div className={hero ? "hero-portrait" : "field-portrait"}>
      <button
        type="button"
        className="scan-frame"
        aria-label={position === 100 ? "Show original portrait" : "Reveal skeleton portrait"}
        disabled={!ready}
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
        <Image src="/images/vaibhav-field.webp" alt={`${HERO.name} outdoors`} fill priority={hero} draggable={false}
          sizes={hero ? "(min-width: 640px) 368px, 78vw" : "(max-width: 1024px) 100vw, 40vw"} className="scan-photo" />
        {!failed && (
          <Image src="/images/vaibhav-scan.svg" fill unoptimized loading="eager" alt="" draggable={false}
            onLoad={() => setReady(true)} onError={() => setFailed(true)}
            style={{ clipPath: `inset(0 ${100 - amount}% 0 0)` }} />
        )}
        {amount > 0 && amount < 100 && (
          <span className="scan-line" style={{ left: amount + "%" }} />
        )}
      </button>
      {!failed && (
        <label className="scan-control">
          <ScanLine aria-hidden="true" size={17} />
          X-ray
          <input type="range" min="0" max="100" value={amount} disabled={!ready}
            aria-label="Skeleton reveal" aria-valuetext={amount + "% skeleton"}
            onChange={event => { setPreview(null); setPosition(event.target.valueAsNumber); }} />
        </label>
      )}
    </div>
  );
}
