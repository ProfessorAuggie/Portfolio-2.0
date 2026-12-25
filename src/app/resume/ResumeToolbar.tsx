"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Download, Moon, Printer, Sun } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";

export function ResumeToolbar() {
  const { theme, toggleTheme } = usePortfolio();

  return (
    <div className="no-print sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-md">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Portfolio</span>
        </Link>

        <div className="flex items-center gap-2">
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

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 border border-[var(--line-strong)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Print</span>
          </button>

          <a
            href="/api/resume-pdf"
            download="Vaibhav_Kushwaha_Resume.pdf"
            className="inline-flex items-center gap-1.5 bg-[var(--accent)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--accent-contrast)] hover:brightness-110 transition-all"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
