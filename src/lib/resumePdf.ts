import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { getParsedResume, segmentsToText, type ResumeSegment } from "@/lib/resumeLatex";

/** Replace characters not in WinAnsi so Helvetica/standard PDF fonts never throw. */
function safePdfText(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2013/g, "-")
    .replace(/\u2014/g, "--")
    .replace(/\u2026/g, "...")
    .replace(/\u2022/g, "-")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");
}

function wrapText(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const clean = safePdfText(text).trim();
  if (!clean) return [];
  const words = clean.split(/\s+/);
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function formatSegmentsForPdf(segments: ResumeSegment[]): string {
  return safePdfText(segmentsToText(segments));
}

export async function generateResumePdf(): Promise<Uint8Array> {
  const resume = getParsedResume();
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`${resume.name} — Resume`);
  pdfDoc.setAuthor(resume.name);
  pdfDoc.setSubject("Developer Resume");

  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 612; // Letter width (pt)
  const pageHeight = 792; // Letter height (pt)
  const marginX = 46;
  const marginTop = 44;
  const marginBottom = 42;
  const contentWidth = pageWidth - marginX * 2;

  const ink = rgb(0.118, 0.118, 0.11); // #1E1E1C
  const muted = rgb(0.32, 0.32, 0.31);
  const accent = rgb(0.122, 0.31, 0.8); // #1F4FCC

  let page: PDFPage = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - marginTop;

  const ensureSpace = (needed: number) => {
    if (y - needed < marginBottom) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      y = pageHeight - marginTop;
    }
  };

  // Header
  const nameText = safePdfText(resume.name);
  page.drawText(nameText, {
    x: marginX,
    y: y - 20,
    size: 20,
    font: bold,
    color: ink,
  });
  y -= 28;

  const taglineText = formatSegmentsForPdf(resume.tagline);
  if (taglineText) {
    for (const line of wrapText(taglineText, regular, 9.5, contentWidth)) {
      page.drawText(line, { x: marginX, y: y - 9, size: 9.5, font: regular, color: accent });
      y -= 13;
    }
  }

  const contactText = resume.contact
    .map((segs) => formatSegmentsForPdf(segs))
    .filter(Boolean)
    .join("  |  ");
  if (contactText) {
    for (const line of wrapText(contactText, regular, 8.2, contentWidth)) {
      page.drawText(line, { x: marginX, y: y - 8, size: 8.2, font: regular, color: muted });
      y -= 11;
    }
  }

  y -= 6;
  page.drawLine({
    start: { x: marginX, y },
    end: { x: pageWidth - marginX, y },
    thickness: 1.2,
    color: accent,
  });
  y -= 14;

  // Sections
  for (const section of resume.sections) {
    ensureSpace(34);

    page.drawText(safePdfText(section.title).toUpperCase(), {
      x: marginX,
      y: y - 10,
      size: 9.8,
      font: bold,
      color: accent,
    });
    y -= 13;
    page.drawLine({
      start: { x: marginX, y },
      end: { x: pageWidth - marginX, y },
      thickness: 0.6,
      color: rgb(0.75, 0.72, 0.66),
    });
    y -= 11;

    // Paragraphs
    for (const para of section.paragraphs) {
      const lines = wrapText(formatSegmentsForPdf(para), regular, 8.8, contentWidth);
      for (const line of lines) {
        ensureSpace(13);
        page.drawText(line, { x: marginX, y: y - 8, size: 8.8, font: regular, color: ink });
        y -= 11.5;
      }
      y -= 4;
    }

    // Structured entries
    for (const entry of section.entries) {
      ensureSpace(28);
      const titleStr = formatSegmentsForPdf(entry.title);
      const rightStr = formatSegmentsForPdf(entry.right);
      const rightWidth = rightStr ? bold.widthOfTextAtSize(rightStr, 8.3) : 0;

      const titleMaxWidth = contentWidth - rightWidth - (rightStr ? 14 : 0);
      const titleLines = wrapText(titleStr, bold, 9.2, Math.max(titleMaxWidth, 160));
      if (titleLines.length > 0) {
        page.drawText(titleLines[0], { x: marginX, y: y - 9, size: 9.2, font: bold, color: ink });
      }
      if (rightStr) {
        page.drawText(rightStr, {
          x: pageWidth - marginX - rightWidth,
          y: y - 8.5,
          size: 8.3,
          font: regular,
          color: muted,
        });
      }
      y -= 12;

      for (let t = 1; t < titleLines.length; t++) {
        ensureSpace(12);
        page.drawText(titleLines[t], { x: marginX, y: y - 8, size: 9, font: bold, color: ink });
        y -= 11.5;
      }

      if (entry.organization && entry.organization.length > 0) {
        const orgStr = formatSegmentsForPdf(entry.organization);
        const locStr = entry.location ? formatSegmentsForPdf(entry.location) : "";
        const locWidth = locStr ? regular.widthOfTextAtSize(locStr, 8.2) : 0;
        page.drawText(orgStr, { x: marginX, y: y - 8, size: 8.4, font: regular, color: accent });
        if (locStr) {
          page.drawText(locStr, {
            x: pageWidth - marginX - locWidth,
            y: y - 8,
            size: 8.2,
            font: regular,
            color: muted,
          });
        }
        y -= 11.5;
      }

      for (const bullet of entry.bullets) {
        const lines = wrapText(formatSegmentsForPdf(bullet), regular, 8.4, contentWidth - 12);
        for (let l = 0; l < lines.length; l++) {
          ensureSpace(11.5);
          if (l === 0) {
            page.drawText("-", { x: marginX + 2, y: y - 8, size: 8.4, font: bold, color: accent });
          }
          page.drawText(lines[l], {
            x: marginX + 12,
            y: y - 8,
            size: 8.4,
            font: regular,
            color: ink,
          });
          y -= 10.8;
        }
      }
      y -= 5;
    }

    // Loose list items (skills, credentials, profiles, languages)
    for (const item of section.items) {
      const lines = wrapText(formatSegmentsForPdf(item), regular, 8.5, contentWidth - 10);
      for (let l = 0; l < lines.length; l++) {
        ensureSpace(11.5);
        if (l === 0) {
          page.drawText("-", { x: marginX + 1, y: y - 8, size: 8.4, font: bold, color: accent });
        }
        page.drawText(lines[l], {
          x: marginX + 10,
          y: y - 8,
          size: 8.5,
          font: regular,
          color: ink,
        });
        y -= 10.8;
      }
    }

    y -= 8;
  }

  return pdfDoc.save();
}
