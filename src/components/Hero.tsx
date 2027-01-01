"use client";

import { PortraitScan } from "./PortraitScan";
import React, { useEffect, useState } from "react";
import { Download, Check, Copy, ArrowUpRight, Mail } from "lucide-react";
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
    <section id="top" className="cover">
      <div className="cover-grid">
        <div className="cover-title">
          <p className="flex items-center gap-2 text-sm font-medium">
            <span aria-hidden className="size-2 rounded-full bg-[#316BFF] animate-hq-pulse" />
            {HERO.status}
          </p>
          <h1>{HERO.shortName}<br />{HERO.name.slice(HERO.shortName.length + 1)}<span>.</span></h1>
          <p className="cover-role">{HERO.rotatingRoles[roleIndex]}</p>
        </div>

        <div className="cover-art">
          <div className="cover-sun" aria-hidden />
          <PortraitScan hero />
          <div className="scan-note" aria-hidden="true">
            <svg viewBox="0 0 98 70" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M92 5Q89 40 59 39C37 38 51 13 60 29Q74 52 8 62M20 49L6 62L23 66"/>
            </svg>
            Try X-ray
          </div>
          <svg viewBox="0 0 84 90" className="cover-ink hq-decorative" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M33 4Q32 36 7 40Q34 39 37 75Q36 43 62 37Q36 36 33 4ZM69 54Q68 69 56 71Q71 72 70 86Q72 72 82 70Q70 69 69 54Z"/>
          </svg>
        </div>

        <div className="cover-copy">
          <p className="text-lg sm:text-xl font-medium tracking-tight">{HERO.headline}</p>
          <p className="mt-3 max-w-xl text-muted leading-relaxed">{HERO.intro}</p>
          <div className="hero-actions flex flex-wrap gap-3 mt-6">
            <a className="hero-primary" href="#projects">View Projects <ArrowUpRight size={18} aria-hidden /></a>
            <a href="#contact"><Mail size={16} aria-hidden /> Contact</a>
          </div>
          <div className="cover-links flex flex-wrap items-center gap-x-5 text-sm">
            <button type="button" onClick={() => openHireMe("skills")}>Hire Me</button>
            <button type="button" onClick={handleCopyEmail} aria-live="polite">
              {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
              {copied ? "Copied Email" : "Copy Email"}
            </button>
            <a href="/api/resume-pdf" download="Vaibhav_Kushwaha_Resume.pdf">
              <Download aria-hidden size={15} /> Résumé PDF
            </a>
          </div>
        </div>
      </div>

      <div className="cover-stats">
        {HERO.highlights.map(item => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
        <span className="hidden lg:block font-mono text-xs text-muted hq-decorative">
          {HERO.rotatingTaglines[taglineIndex]}
        </span>
      </div>
      <a href="#experience" className="flex flex-wrap gap-x-6 gap-y-2 py-6 text-sm text-muted">
        <span className="font-semibold text-ink">Experience ↘</span>
        {EXPERIENCE.map(item => <span key={item.id}>{item.organization}</span>)}
      </a>
    </section>
  );
}
