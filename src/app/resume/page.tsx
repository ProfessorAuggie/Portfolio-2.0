import type { Metadata } from "next";
import { getParsedResume } from "@/lib/resumeLatex";
import { ResumeDocument } from "@/components/ResumeDocument";
import { ResumeToolbar } from "@/app/resume/ResumeToolbar";
import { SITE_URL } from "@/data/portfolio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Printable resume for Vaibhav Kushwaha — generated directly from resume/resume.tex with PDF download.",
  alternates: {
    canonical: `${SITE_URL}/resume`,
  },
};

export default function ResumePage() {
  const resume = getParsedResume();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <ResumeToolbar />
      <main id="main-content" className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
        <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
          <span>Auto-rendered from resume/resume.tex</span>
          <span>Use Print for browser PDF or Download PDF</span>
        </div>
        <ResumeDocument
          resume={{
            source: resume.source,
            name: resume.name,
            tagline: resume.tagline,
            contact: resume.contact,
            sections: resume.sections,
            updatedAt: resume.updatedAt,
          }}
        />
      </main>
    </div>
  );
}
