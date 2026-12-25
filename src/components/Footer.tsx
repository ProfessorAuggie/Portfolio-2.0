import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { CONTACT, HERO } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[var(--ink-strong)]">
            © 2026 {HERO.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] text-[var(--muted)]">
            Original Coder&apos;s HQ theme · All content verified from source dossier.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.12em]">
          <Link href="/resume" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors">
            Resume
          </Link>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 border border-[var(--line)] px-2.5 py-1 text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
