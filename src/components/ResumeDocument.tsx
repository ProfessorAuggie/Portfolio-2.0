import React from "react";
import type { ParsedResume, ResumeSegment } from "@/lib/resumeLatex";

function InlineSegments({ segments }: { segments: ResumeSegment[] }) {
  return (
    <>
      {segments.map((seg, idx) => {
        let content: React.ReactNode = seg.text;
        if (seg.bold && seg.italic) {
          content = (
            <strong className="font-semibold">
              <em>{content}</em>
            </strong>
          );
        } else if (seg.bold) {
          content = <strong className="font-semibold text-[var(--ink-strong)]">{content}</strong>;
        } else if (seg.italic) {
          content = <em className="italic">{content}</em>;
        }

        if (seg.href) {
          const isExternal = !seg.href.startsWith("mailto:");
          return (
            <a
              key={idx}
              href={seg.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="text-[var(--accent)] underline decoration-[var(--line-strong)] underline-offset-2 hover:decoration-[var(--accent)]"
            >
              {content}
            </a>
          );
        }

        return <React.Fragment key={idx}>{content}</React.Fragment>;
      })}
    </>
  );
}

export function ResumeDocument({
  resume,
  compact = false,
}: {
  resume: Omit<ParsedResume, "rawTex">;
  compact?: boolean;
}) {
  return (
    <article
      className={`resume-sheet border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink)] ${
        compact ? "p-5 text-[13px]" : "p-6 sm:p-10 text-[14px]"
      } leading-relaxed`}
    >
      <header className="border-b-2 border-[var(--accent)] pb-4">
        <h1
          className={`font-display font-bold uppercase tracking-wide text-[var(--ink-strong)] ${
            compact ? "text-3xl" : "text-4xl sm:text-5xl"
          }`}
        >
          {resume.name}
        </h1>
        {resume.tagline.length > 0 && (
          <p className="mt-1 font-medium text-[var(--accent)]">
            <InlineSegments segments={resume.tagline} />
          </p>
        )}
        {resume.contact.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] sm:text-xs text-[var(--muted)]">
            {resume.contact.map((segs, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span aria-hidden="true">|</span>}
                <span>
                  <InlineSegments segments={segs} />
                </span>
              </React.Fragment>
            ))}
          </div>
        )}
      </header>

      <div className="mt-6 space-y-6">
        {resume.sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.08em] text-[var(--accent)] border-b border-[var(--line)] pb-1">
              {section.title}
            </h2>

            {section.paragraphs.length > 0 && (
              <div className="mt-2.5 space-y-2 text-[var(--ink)]">
                {section.paragraphs.map((para, i) => (
                  <p key={i}>
                    <InlineSegments segments={para} />
                  </p>
                ))}
              </div>
            )}

            {section.entries.length > 0 && (
              <div className="mt-3 space-y-4">
                {section.entries.map((entry, idx) => (
                  <div key={idx}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
                      <h3 className="font-semibold text-[var(--ink-strong)]">
                        <InlineSegments segments={entry.title} />
                      </h3>
                      {entry.right.length > 0 && (
                        <span className="font-mono text-xs text-[var(--muted)] shrink-0">
                          <InlineSegments segments={entry.right} />
                        </span>
                      )}
                    </div>
                    {((entry.organization && entry.organization.length > 0) ||
                      (entry.location && entry.location.length > 0)) && (
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 text-xs sm:text-[13px]">
                        {entry.organization && entry.organization.length > 0 && (
                          <span className="font-medium text-[var(--accent)]">
                            <InlineSegments segments={entry.organization} />
                          </span>
                        )}
                        {entry.location && entry.location.length > 0 && (
                          <span className="text-[var(--muted)]">
                            <InlineSegments segments={entry.location} />
                          </span>
                        )}
                      </div>
                    )}
                    {entry.bullets.length > 0 && (
                      <ul className="mt-1.5 list-disc pl-5 space-y-1 text-[var(--ink)]">
                        {entry.bullets.map((b, bIdx) => (
                          <li key={bIdx}>
                            <InlineSegments segments={b} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {section.items.length > 0 && (
              <ul className="mt-2.5 grid gap-1.5 text-[var(--ink)]">
                {section.items.map((item, iIdx) => (
                  <li key={iIdx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
                    <span>
                      <InlineSegments segments={item} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <footer className="mt-8 border-t border-[var(--line)] pt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted)]">
        <span>Source: resume/resume.tex</span>
        <span>Updated: {new Date(resume.updatedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
      </footer>
    </article>
  );
}
