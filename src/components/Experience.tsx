"use client";

import React, { useState } from "react";
import { ChevronDown, MapPin, Users } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";

export function Experience() {
  const { openClubModal } = usePortfolio();
  const [expandedIds, setExpandedIds] = useState<string[]>([
    "hackerrank-campus-lead",
    "gfg-technical-writer",
  ]);
  const [filter, setFilter] = useState<"all" | "internship" | "leadership">("all");

  const toggle = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const items =
    filter === "all" ? EXPERIENCE : EXPERIENCE.filter((e) => e.kind === filter);

  return (
    <section id="experience" className="relative py-20 sm:py-28 border-b border-[var(--line)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeader
            code="TIMELINE // 03"
            title="Mission Log"
            subtitle="Internships and leadership roles — expand any mission for full operational notes."
          />

          <div className="flex flex-wrap gap-2 md:mb-12">
            {(
              [
                ["all", "All Missions"],
                ["internship", "Internships"],
                ["leadership", "Leadership"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] border transition-colors ${
                  filter === key
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Vertical timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Vertical glowing spine */}
          <div
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[var(--accent)] via-[var(--line-strong)] to-[var(--line)]"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {items.map((item, idx) => {
              const isOpen = expandedIds.includes(item.id);
              return (
                <Reveal key={item.id} delayMs={idx * 45}>
                  <div className="relative">
                    {/* Node marker */}
                    <span
                      className={`absolute -left-[22px] sm:-left-[34px] top-6 h-3.5 w-3.5 border-2 border-[var(--accent)] transition-colors ${
                        isOpen ? "bg-[var(--accent)]" : "bg-[var(--bg)]"
                      }`}
                      aria-hidden="true"
                    />

                    <article className="armor-panel overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggle(item.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--accent-soft)]/40 transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] border border-[var(--line-strong)] bg-[var(--accent-soft)] px-2 py-0.5 text-[var(--accent)]">
                              {item.kind === "internship" ? "Internship" : "Leadership"}
                            </span>
                            <span className="font-mono text-xs text-[var(--muted)]">
                              {item.period}
                            </span>
                          </div>
                          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[var(--ink-strong)] leading-tight">
                            {item.role}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                            <span className="font-medium text-[var(--accent)]">
                              {item.organization}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)]">
                              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                              {item.location}
                            </span>
                          </div>
                          <p className="mt-2 text-sm text-[var(--muted)]">{item.summary}</p>
                        </div>

                        <span className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                          <span>{isOpen ? "Collapse" : "Expand"}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[var(--line)] bg-[var(--bg)]/40 px-5 py-5 sm:px-6 space-y-5">
                          {item.bullets.length > 0 && (
                            <ul className="space-y-2 text-sm sm:text-[15px] text-[var(--ink)]">
                              {item.bullets.map((b) => (
                                <li key={b} className="flex items-start gap-2.5">
                                  <span
                                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                                    aria-hidden="true"
                                  />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {item.subRoles && item.subRoles.length > 0 && (
                            <div className="grid gap-5 md:grid-cols-2">
                              {item.subRoles.map((sr) => (
                                <div
                                  key={sr.title}
                                  className="border-l-2 border-[var(--accent)] pl-4 space-y-2"
                                >
                                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <h4 className="font-display text-xl font-bold uppercase tracking-wide text-[var(--ink-strong)]">
                                      {sr.title}
                                    </h4>
                                    <span className="font-mono text-[11px] text-[var(--muted)]">
                                      {sr.period}
                                    </span>
                                  </div>
                                  <ul className="space-y-1.5 text-sm text-[var(--ink)]">
                                    {sr.bullets.map((b) => (
                                      <li key={b} className="flex items-start gap-2">
                                        <span
                                          className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent)]"
                                          aria-hidden="true"
                                        />
                                        <span>{b}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            <ul className="flex flex-wrap gap-2">
                              {item.tags.map((tag) => (
                                <li
                                  key={tag}
                                  className="border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
                                >
                                  {tag}
                                </li>
                              ))}
                            </ul>

                            {item.hasClubModal && (
                              <button
                                type="button"
                                onClick={openClubModal}
                                className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition-colors"
                              >
                                <Users className="h-4 w-4" aria-hidden="true" />
                                View Events &amp; Team
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
