"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Briefcase, Menu, Moon, Sun, X } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "lab", label: "In the Lab" },
  { id: "projects", label: "Projects" },
  { id: "stats", label: "Stats" },
  { id: "contact", label: "Contact" },
];

function showMenu(dialog: HTMLDialogElement | null) {
  if (!dialog) return;
  dialog.showModal();
  return () => dialog.close();
}

export function Navbar() {
  const { theme, toggleTheme, recruiterMode, toggleRecruiterMode, openHireMe } = usePortfolio();
  const [activeId, setActiveId] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);
      setScrolled(scrollTop > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeOnResize = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeOnResize);
    return () => {
      document.body.style.overflow = orig;
      desktop.removeEventListener("change", closeOnResize);
    };
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView();
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? "bg-[var(--bg)]/92 backdrop-blur-md border-b border-[var(--line)]"
            : "bg-[var(--bg)]/60 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            aria-label="Scroll to top"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <span className="inline-flex h-10 w-10 rounded-xl items-center justify-center border border-[var(--accent)] bg-[var(--accent-soft)] font-display text-base font-extrabold tracking-wider text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)]">
              VK
            </span>
            <span className="hidden sm:inline font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-strong)]">
              Vaibhav.HQ
            </span>
          </button>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--muted)] hover:text-[var(--ink-strong)]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-3 -bottom-[11px] h-[2px] bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleRecruiterMode}
              aria-pressed={recruiterMode}
              title="Toggle plain, fast Recruiter Mode"
              className={`hidden sm:inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                recruiterMode
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
                  : "border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recruiter</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/resume"
              className="hidden md:inline-flex items-center border border-[var(--line)] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              Resume
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex h-8 w-8 items-center justify-center border border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Full-screen mobile menu */}
      {mobileOpen && (
        <dialog
          ref={showMenu}
          onCancel={() => setMobileOpen(false)}
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 m-0 w-full max-w-none h-dvh max-h-none overflow-y-auto z-50 flex flex-col bg-[var(--bg)] text-[var(--ink)] xl:hidden"
        >
          <div className="flex h-14 items-center justify-between border-b border-[var(--line)] px-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Navigation // HUD
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-1 shrink-0 flex-col justify-center gap-2 px-6">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`flex items-baseline gap-4 py-2 text-left border-b border-[var(--line)]/60 ${
                  activeId === item.id ? "text-[var(--accent)]" : "text-[var(--ink-strong)]"
                }`}
              >
                <span className="font-mono text-xs text-[var(--muted)]">
                  0{idx + 1}
                </span>
                <span className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="border-t border-[var(--line)] p-6 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openHireMe("skills");
                }}
                className="bg-[var(--accent)] px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-contrast)] font-semibold"
              >
                Hire Me
              </button>
              <Link
                href="/resume"
                onClick={() => setMobileOpen(false)}
                className="border border-[var(--line-strong)] px-4 py-3 text-center font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-strong)]"
              >
                Full Resume
              </Link>
            </div>
            <button
              type="button"
              onClick={toggleRecruiterMode}
              aria-pressed={recruiterMode}
              className={`w-full border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] ${
                recruiterMode
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--line)] text-[var(--ink)]"
              }`}
            >
              Recruiter Mode: {recruiterMode ? "ON" : "OFF"}
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
