"use client";

import { PortraitScan } from "./PortraitScan";
import React, { useEffect, useState } from "react";
import { ArrowDown, Download, Check, Copy, ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { CONTACT, EXPERIENCE, HERO } from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioProvider";

export function Hero() {
  const { openHireMe, recruiterMode, reducedMotion } = usePortfolio();
  const [roleIndex, setRoleIndex] = useState(0);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (recruiterMode || reducedMotion) return;

    const roleTimer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO.rotatingRoles.length);
    }, 3500);

    const taglineTimer = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % HERO.rotatingTaglines.length);
    }, 5000);

    return () => {
      window.clearInterval(roleTimer);
      window.clearInterval(taglineTimer);
    };
  }, [recruiterMode, reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("input");
      input.value = CONTACT.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[92svh] flex flex-col justify-between overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-14 hq-grid-bg border-b border-[var(--line)]"
    >
      {/* Moving "VK" searchlight beam (hidden in Recruiter Mode) */}
      <div
        className="hq-decorative pointer-events-none absolute inset-0 overflow-hidden opacity-50"
        aria-hidden="true"
      >
        {/* Atmospheric radial horizon glow */}
        <div
          className="absolute inset-x-0 bottom-0 h-[70%]"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 88%, var(--accent-soft), transparent 72%)",
          }}
        />

        {/* Sweeping searchlight beam + original VK sky emblem */}
        <div className="animate-vk-sweep opacity-40 absolute bottom-[110px] left-[75%] -translate-x-1/2 w-[560px] h-[680px] sm:w-[760px] sm:h-[820px] flex flex-col items-center justify-end">
          {/* Sky projection ring */}
          <div className="absolute top-[8%] left-1/2 -translate-x-1/2 h-44 w-44 sm:h-60 sm:w-60 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] flex items-center justify-center shadow-[0_0_90px_var(--accent-soft)]">
            <div className="h-[84%] w-[84%] rounded-full border border-[var(--accent)]/25 flex items-center justify-center">
              <span className="font-display text-6xl sm:text-8xl font-extrabold tracking-[0.08em] text-[var(--accent)]/45 select-none">
                {HERO.monogram}
              </span>
            </div>
          </div>

          {/* Searchlight cone */}
          <div
            className="w-full h-[82%]"
            style={{
              background:
                "linear-gradient(to top, var(--accent-soft) 0%, rgba(108,151,255,0.035) 68%, transparent 100%)",
              clipPath: "polygon(47% 100%, 53% 100%, 82% 0%, 18% 0%)",
            }}
          />
        </div>

        {/* Original night-city skyline silhouette */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-44 sm:h-56 w-full text-[var(--surface)]"
          fill="currentColor"
        >
          {/* Far distant skyline layer */}
          <path
            opacity="0.45"
            d="M0 240V150h46v-28h36v28h34V112h24v-14h16v14h24v38h38v-60h42v60h30v-22h28v22h40V84h20V68h10v16h26v66h38v-40h54v40h46V94h32v56h28v-28h46v28h34V74h34v76h44v-36h40v36h36v-64h48v64h30V96h24V80h14v16h22v54h42v-32h50v32h40V62h38v88h42v-48h46v48h34v-26h50v26h48v90H0Z"
          />
          {/* Foreground dark skyline layer */}
          <path
            className="text-[var(--bg)]"
            d="M0 240V182h34v-46h28v46h22v-22h26v22h32v-82h20v-18h14v18h20v82h26v-36h38v36h34v-54h18v54h28v-104h38v104h22v-30h34v30h26v-70h44v70h26v-44h30v44h30v-92h40v92h26v-24h40v24h34v-66h38v66h24v-50h30v50h36v-112h28v-20h10v20h26v112h30v-40h42v40h28v-78h34v78h24v-30h38v30h28v-58h36v58h38v58H0Z"
          />
          {/* Glowing window accents */}
          <g className="fill-[var(--accent)]" opacity="0.38">
            <rect x="150" y="114" width="6" height="4" />
            <rect x="164" y="128" width="6" height="4" />
            <rect x="150" y="142" width="6" height="4" />
            <rect x="330" y="96" width="8" height="4" />
            <rect x="346" y="112" width="8" height="4" />
            <rect x="330" y="130" width="8" height="4" />
            <rect x="652" y="108" width="7" height="4" />
            <rect x="668" y="124" width="7" height="4" />
            <rect x="652" y="140" width="7" height="4" />
            <rect x="974" y="88" width="6" height="4" />
            <rect x="988" y="104" width="6" height="4" />
            <rect x="974" y="120" width="6" height="4" />
            <rect x="1182" y="122" width="6" height="4" />
            <rect x="1196" y="138" width="6" height="4" />
          </g>
        </svg>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 my-auto py-10 grid lg:grid-cols-[1.35fr_1fr] gap-14 items-center">
        <div className="max-w-4xl">
          {/* Status + Rotating tagline */}
          <div className="flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-4 mb-5">
            <span className="inline-flex items-center gap-2 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent)] animate-hq-pulse"
                aria-hidden="true"
              />
              {HERO.status}
            </span>
            <span className="font-mono text-xs sm:text-sm text-[var(--muted)]" aria-live="off">
              {HERO.rotatingTaglines[taglineIndex]}
            </span>
          </div>

          <h1 className="text-[clamp(2.9rem,11vw,6.5rem)] lg:text-[clamp(5rem,7.5vw,6.5rem)] font-semibold tracking-[-.075em] leading-[.98]">
            {HERO.name.split(" ")[0]}<br />
            <span className="relative inline-block">
              {HERO.name.split(" ").slice(1).join(" ")}
              <svg aria-hidden="true" viewBox="0 0 360 18" className="hq-decorative absolute -bottom-[.16em] left-0 w-full text-accent" fill="none">
                <path d="M3 15Q140 -4 357 8Q250 5 173 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          {/* Rotating Role */}
          <div className="mt-7 min-h-10 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[var(--accent)] shrink-0" aria-hidden="true" />
            <p
              className="font-mono text-sm sm:text-lg font-semibold text-ink sm:text-accent"
              aria-live="off"
            >
              {HERO.rotatingRoles[roleIndex]}
            </p>
          </div>

          {/* Headline + Intro from docx */}
          <p className="mt-3 text-lg sm:text-xl font-medium text-[var(--ink-strong)] max-w-2xl leading-snug">
            {HERO.headline}
          </p>
          <p className="mt-2 text-base text-[var(--muted)] max-w-xl leading-relaxed">
            {HERO.intro}
          </p>

          <div className="hero-actions mt-7 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
            <a className="hero-primary" href="#projects">
              View Projects <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact"><Mail size={16} aria-hidden="true" />Contact</a>
            <button type="button" onClick={() => openHireMe("skills")}>
              <ShieldCheck size={16} aria-hidden="true" /> Hire Me
            </button>
            <button type="button" onClick={handleCopyEmail} aria-live="polite">
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
          <a className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink" href="/api/resume-pdf" download="Vaibhav_Kushwaha_Resume.pdf">
            <Download aria-hidden="true" size={16} /> Download résumé (PDF)
          </a>
        </div>
        <PortraitScan hero />
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-[var(--line)] pt-6">
          <div className="grid grid-cols-3 gap-3 sm:gap-8">
            {HERO.highlights.map((item) => (
              <div key={item.label}>
                <div className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink-strong)] leading-none">
                  {item.value}
                </div>
                <div className="mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <a
            href="#about"
            className="hidden md:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            <span>Scroll to Dossier</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
        <a href="#experience" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          <span className="font-mono text-xs uppercase tracking-wider text-ink">Experience ↘</span>
          {EXPERIENCE.map(item => <span key={item.id}>{item.organization}</span>)}
        </a>
      </div>
    </section>
  );
}
