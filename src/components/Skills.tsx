"use client";

import React, { useState } from "react";
import { Cpu } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function Skills() {
  const [selected, setSelected] = useState<string>("all");

  const visibleCategories =
    selected === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selected);

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 border-b border-[var(--line)] hq-grid-bg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="LOADOUT // 02"
          title="Gadget Belt"
          subtitle="Filterable tool pouches grouped by engineering layer."
        />

        {/* Category filter tabs */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selected === "all"}
            onClick={() => setSelected("all")}
            className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] border transition-colors ${
              selected === "all"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold"
                : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            }`}
          >
            All ({SKILL_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0)})
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const active = selected === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat.id)}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] border transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                }`}
              >
                {cat.label} ({cat.items.length})
              </button>
            );
          })}
        </div>

        {/* Tool pouches */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((cat, idx) => (
            <Reveal key={cat.id} delayMs={idx * 50}>
              <article className="armor-panel p-6 h-full flex flex-col">
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--ink-strong)]">
                      {cat.label}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                    {cat.code}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <li
                      key={skill}
                      className="border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--ink-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
