"use client";

import React from "react";
import Link from "next/link";
import { Download, ExternalLink, FileText, Layers } from "lucide-react";
import { HERO, SKILL_CATEGORIES } from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioProvider";
import { Modal } from "@/components/Modal";
import { ResumeDocument } from "@/components/ResumeDocument";
import type { ParsedResume } from "@/lib/resumeLatex";

export function HireMeModal({ resume }: { resume: Omit<ParsedResume, "rawTex"> }) {
  const { hireMeOpen, closeHireMe, hireMeTab, setHireMeTab } = usePortfolio();

  return (
    <Modal
      open={hireMeOpen}
      onClose={closeHireMe}
      title="Work With Vaibhav"
      subtitle="Recruitment Brief // Ready For 2026"
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Tabs */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-3"
          role="tablist"
          aria-label="Hire Me tabs"
        >
          <div className="flex gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={hireMeTab === "skills"}
              onClick={() => setHireMeTab("skills")}
              className={`inline-flex items-center gap-2 border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                hireMeTab === "skills"
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)]"
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Arsenal
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={hireMeTab === "resume"}
              onClick={() => setHireMeTab("resume")}
              className={`inline-flex items-center gap-2 border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                hireMeTab === "resume"
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)]"
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume Preview
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/resume"
              onClick={closeHireMe}
              className="inline-flex items-center gap-1.5 border border-[var(--line-strong)] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Full Resume</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <a
              href="/api/resume-pdf"
              download="Vaibhav_Kushwaha_Resume.pdf"
              className="inline-flex items-center gap-1.5 bg-[var(--accent)] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[var(--accent-contrast)] hover:brightness-110 transition-all"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {hireMeTab === "skills" ? (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-3">
              {HERO.highlights.map((item) => (
                <div key={item.label} className="border border-[var(--line)] bg-[var(--bg)] p-4">
                  <div className="font-display text-3xl font-bold text-[var(--accent)] leading-none">
                    {item.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="border border-[var(--line)] bg-[var(--surface)] p-4">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-2.5">
                    {cat.label}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-strong)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="font-mono text-xs text-[var(--muted)]">
              Synced directly from <code className="text-[var(--accent)]">resume/resume.tex</code>.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <ResumeDocument resume={resume} compact />
          </div>
        )}
      </div>
    </Modal>
  );
}
