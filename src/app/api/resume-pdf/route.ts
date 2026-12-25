import { NextResponse } from "next/server";
import { generateResumePdf } from "@/lib/resumePdf";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const bytes = await generateResumePdf();
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Vaibhav_Kushwaha_Resume.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate PDF from resume/resume.tex." },
      { status: 500 }
    );
  }
}
