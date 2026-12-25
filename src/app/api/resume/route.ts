import { NextResponse } from "next/server";
import { getParsedResume } from "@/lib/resumeLatex";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const resume = getParsedResume();
    return NextResponse.json({
      source: resume.source,
      name: resume.name,
      tagline: resume.tagline,
      contact: resume.contact,
      sections: resume.sections,
      updatedAt: resume.updatedAt,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to read resume/resume.tex." },
      { status: 500 }
    );
  }
}
