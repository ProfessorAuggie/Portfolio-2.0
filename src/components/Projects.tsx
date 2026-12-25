"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, FolderOpen } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { Modal } from "@/components/Modal";

function CaseDiagram({ id }: { id: string }) {
  // Original minimal geometric blueprint SVG (zero external/invented screenshots)
  if (id === "algonerve") {
    return (
      <svg viewBox="0 0 280 96" className="w-full h-24 text-[var(--accent)]" fill="none" aria-hidden="true">
        <line x1="56" y1="28" x2="112" y2="60" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="112" y1="60" x2="176" y2="26" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="176" y1="26" x2="230" y2="62" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="112" y1="60" x2="230" y2="62" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 4" strokeWidth="1.5" />
        <circle cx="56" cy="28" r="10" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
        <circle cx="112" cy="60" r="12" fill="var(--accent-soft)" stroke="currentColor" strokeWidth="2" />
        <circle cx="176" cy="26" r="10" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
        <circle cx="230" cy="62" r="10" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "scalecache") {
    return (
      <svg viewBox="0 0 280 96" className="w-full h-24 text-[var(--accent)]" fill="none" aria-hidden="true">
        <circle cx="140" cy="48" r="34" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="5 4" strokeWidth="1.5" />
        <circle cx="140" cy="14" r="7" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
        <circle cx="174" cy="48" r="7" fill="var(--accent-soft)" stroke="currentColor" strokeWidth="2" />
        <circle cx="140" cy="82" r="7" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
        <circle cx="106" cy="48" r="7" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
        <line x1="40" y1="48" x2="99" y2="48" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
        <line x1="181" y1="48" x2="240" y2="48" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
      </svg>
    );
  }
  if (id === "eventstream") {
    return (
      <svg viewBox="0 0 280 96" className="w-full h-24 text-[var(--accent)]" fill="none" aria-hidden="true">
        <rect x="24" y="34" width="44" height="28" fill="var(--bg)" stroke="currentColor" strokeWidth="1.5" />
        <rect x="96" y="20" width="84" height="16" fill="var(--accent-soft)" stroke="currentColor" strokeWidth="1.2" />
        <rect x="96" y="40" width="84" height="16" fill="var(--bg)" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.2" />
        <rect x="96" y="60" width="84" height="16" fill="var(--bg)" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
        <rect x="208" y="24" width="48" height="20" fill="var(--bg)" stroke="currentColor" strokeWidth="1.5" />
        <rect x="208" y="52" width="48" height="20" fill="var(--bg)" stroke="currentColor" strokeWidth="1.5" />
        <path d="M68 48H96M180 28H208M180 68H208" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 96" className="w-full h-24 text-[var(--accent)]" fill="none" aria-hidden="true">
      <rect x="34" y="16" width="212" height="64" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
      <line x1="34" y1="30" x2="246" y2="30" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
      <rect x="46" y="40" width="76" height="30" fill="var(--accent-soft)" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
      <rect x="132" y="40" width="102" height="12" fill="var(--bg)" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
      <rect x="132" y="58" width="66" height="12" fill="var(--bg)" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
    </svg>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28 border-b border-[var(--line)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="ARCHIVES // 05"
          title="Case Files"
          subtitle="Select any case file to inspect the problem, architecture solution, challenges, and outcome."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 60}>
              <article className="armor-panel h-full flex flex-col overflow-hidden group">
                {/* Visual / Schematic Header */}
                <div className="relative border-b border-[var(--line)] bg-[var(--bg)]/60 px-6 pt-5 pb-3">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                      {project.logo && (
                        <Image
                          src={project.logo}
                          alt=""
                          width={18}
                          height={18}
                          className="h-[18px] w-[18px]"
                        />
                      )}
                      {project.caseId}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                      {project.category}
                    </span>
                  </div>
                  {project.image ? (
                    <div className="relative h-32 w-full overflow-hidden border border-[var(--line)] bg-[var(--bg)]">
                      <Image
                        src={project.image}
                        alt={`${project.shortTitle} application preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : (
                    <CaseDiagram id={project.id} />
                  )}
                </div>

                <div className="p-6 flex flex-1 flex-col justify-between gap-6">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[var(--ink-strong)] leading-tight group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>

                    <ul className="mt-4 space-y-2 text-sm text-[var(--ink)]">
                      {project.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-strong)]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-2 bg-[var(--accent-soft)] border border-[var(--line-strong)] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition-colors"
                    >
                      <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Case File
                    </button>

                    <div className="flex items-center gap-3">
                      {project.sourceUrl && (
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                        >
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Source</span>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline underline-offset-4"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case File Modal */}
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ""}
        subtitle={selected ? `${selected.caseId} // ${selected.category}` : undefined}
        maxWidthClass="max-w-3xl"
      >
        {selected && (
          <div className="space-y-6">
            {selected.image ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--line)] bg-[var(--bg)]">
                <Image
                  src={selected.image}
                  alt={`${selected.shortTitle} application preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div className="border border-[var(--line)] bg-[var(--bg)] p-4">
                <CaseDiagram id={selected.id} />
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border border-[var(--line)] bg-[var(--surface)] p-4">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
                  The Problem
                </h3>
                <p className="text-sm text-[var(--ink)] leading-relaxed">{selected.problem}</p>
              </div>
              <div className="border border-[var(--line)] bg-[var(--surface)] p-4">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
                  The Solution
                </h3>
                <p className="text-sm text-[var(--ink)] leading-relaxed">{selected.solution}</p>
              </div>
              <div className="border border-[var(--line)] bg-[var(--surface)] p-4">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
                  Challenges
                </h3>
                <p className="text-sm text-[var(--ink)] leading-relaxed">{selected.challenges}</p>
              </div>
              <div className="border border-[var(--line)] bg-[var(--surface)] p-4">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
                  Outcome
                </h3>
                <p className="text-sm text-[var(--ink)] leading-relaxed">{selected.outcome}</p>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
                Key Features
              </h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {selected.keyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2 border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink-strong)]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
              <div className="flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {selected.sourceUrl && (
                  <a
                    href={selected.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--line-strong)] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    Source
                  </a>
                )}
                {selected.demoUrl && (
                  <a
                    href={selected.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[var(--accent)] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] font-semibold text-[var(--accent-contrast)] hover:brightness-110 transition-all"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
