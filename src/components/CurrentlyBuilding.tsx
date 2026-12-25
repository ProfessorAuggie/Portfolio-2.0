import { FlaskConical } from "lucide-react";
import { CURRENTLY_BUILDING } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function CurrentlyBuilding() {
  return (
    <section
      id="lab"
      className="relative py-20 sm:py-28 border-b border-[var(--line)] hq-grid-bg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="R&D BENCH // 04"
          title="In The Lab"
          subtitle="Active focus areas and engineering problems on the workbench."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CURRENTLY_BUILDING.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <article className="armor-panel p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                      <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.labCode}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full bg-[var(--accent)] animate-hq-pulse hq-decorative"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--ink-strong)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink)]"
                    >
                      {tag}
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
