import fs from "node:fs";
import path from "node:path";

export interface ResumeSegment {
  text: string;
  bold?: boolean;
  italic?: boolean;
  href?: string;
}

export interface ResumeEntry {
  kind: "subheading" | "project";
  title: ResumeSegment[];
  right: ResumeSegment[];
  organization?: ResumeSegment[];
  location?: ResumeSegment[];
  bullets: ResumeSegment[][];
}

export interface ResumeSection {
  title: string;
  paragraphs: ResumeSegment[][];
  entries: ResumeEntry[];
  items: ResumeSegment[][];
}

export interface ParsedResume {
  source: "latex";
  name: string;
  tagline: ResumeSegment[];
  contact: ResumeSegment[][];
  sections: ResumeSection[];
  rawTex: string;
  updatedAt: string;
}

const RESUME_PATH = path.join(process.cwd(), "resume", "resume.tex");

/** Remove LaTeX comments (unescaped `%` to end of line). */
function stripComments(tex: string): string {
  return tex
    .split(/\r?\n/)
    .map((line) => {
      let result = "";
      for (let i = 0; i < line.length; i++) {
        if (line[i] === "%" && (i === 0 || line[i - 1] !== "\\")) {
          break;
        }
        result += line[i];
      }
      return result;
    })
    .join("\n");
}

/** Read one balanced `{...}` group starting at index `start`. Returns null if not `{`. */
function readBraceGroup(
  input: string,
  start: number
): { content: string; end: number } | null {
  let i = start;
  while (i < input.length && /\s/.test(input[i])) i++;
  if (input[i] !== "{") return null;

  let depth = 0;
  let content = "";
  for (let j = i; j < input.length; j++) {
    const ch = input[j];
    if (ch === "\\" && j + 1 < input.length) {
      content += ch + input[j + 1];
      j++;
      continue;
    }
    if (ch === "{") {
      if (depth > 0) content += ch;
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0) {
        return { content, end: j + 1 };
      }
      content += ch;
    } else {
      content += ch;
    }
  }
  return null;
}

/** Decode common LaTeX escapes and math bar `$|$`. */
function unescapeLatexText(raw: string): string {
  return raw
    .replace(/\$\|\$/g, "|")
    .replace(/\\&/g, "&")
    .replace(/\\%/g, "%")
    .replace(/\\\$/g, "$")
    .replace(/\\_/g, "_")
    .replace(/\\#/g, "#")
    .replace(/\\~/g, "~")
    .replace(/---/g, "—")
    .replace(/--/g, "–")
    .replace(/``/g, "“")
    .replace(/''/g, "”")
    .replace(/~/g, " ")
    .replace(/\\\\/g, "\n");
}

/** Convert an inline LaTeX snippet into formatted segments. */
export function parseInline(input: string, ctx: { bold?: boolean; italic?: boolean; href?: string } = {}): ResumeSegment[] {
  const segments: ResumeSegment[] = [];
  let buffer = "";
  let i = 0;

  const flush = () => {
    if (!buffer) return;
    const text = unescapeLatexText(buffer);
    if (text) {
      segments.push({
        text,
        ...(ctx.bold ? { bold: true } : {}),
        ...(ctx.italic ? { italic: true } : {}),
        ...(ctx.href ? { href: ctx.href } : {}),
      });
    }
    buffer = "";
  };

  while (i < input.length) {
    const ch = input[i];

    // Escaped single character
    if (ch === "\\" && i + 1 < input.length && "&%$_#\\~ ".includes(input[i + 1])) {
      buffer += ch + input[i + 1];
      i += 2;
      continue;
    }

    // Inline math $|$
    if (ch === "$" && input.slice(i, i + 3) === "$|$") {
      buffer += "|";
      i += 3;
      continue;
    }

    // Command
    if (ch === "\\") {
      const match = input.slice(i).match(/^\\([a-zA-Z]+)\*?/);
      if (match) {
        const cmd = match[1];
        const afterCmd = i + match[0].length;

        if (cmd === "textbf" || cmd === "bf") {
          const g = readBraceGroup(input, afterCmd);
          if (g) {
            flush();
            segments.push(...parseInline(g.content, { ...ctx, bold: true }));
            i = g.end;
            continue;
          }
        }
        if (cmd === "textit" || cmd === "emph" || cmd === "it") {
          const g = readBraceGroup(input, afterCmd);
          if (g) {
            flush();
            segments.push(...parseInline(g.content, { ...ctx, italic: true }));
            i = g.end;
            continue;
          }
        }
        if (cmd === "href") {
          const urlGroup = readBraceGroup(input, afterCmd);
          if (urlGroup) {
            const labelGroup = readBraceGroup(input, urlGroup.end);
            if (labelGroup) {
              flush();
              const safeUrl = urlGroup.content.trim();
              const allowed =
                safeUrl.startsWith("https://") ||
                safeUrl.startsWith("http://") ||
                safeUrl.startsWith("mailto:");
              segments.push(
                ...parseInline(labelGroup.content, {
                  ...ctx,
                  href: allowed ? safeUrl : undefined,
                })
              );
              i = labelGroup.end;
              continue;
            }
          }
        }
        if (cmd === "small" || cmd === "footnotesize" || cmd === "normalsize" || cmd === "underline" || cmd === "text" || cmd === "textrm" || cmd === "textsf" || cmd === "texttt") {
          const g = readBraceGroup(input, afterCmd);
          if (g) {
            flush();
            segments.push(...parseInline(g.content, ctx));
            i = g.end;
            continue;
          }
          i = afterCmd;
          continue;
        }
        if (cmd === "vspace" || cmd === "hspace") {
          const g = readBraceGroup(input, afterCmd);
          i = g ? g.end : afterCmd;
          continue;
        }
        if (cmd === "quad" || cmd === "qquad") {
          buffer += " ";
          i = afterCmd;
          continue;
        }
        // Unknown command — skip command token
        i = afterCmd;
        continue;
      }
    }

    // Bare grouping braces (common in Jake's resume template: \textbf{Lang}{: Java})
    if (ch === "{") {
      const g = readBraceGroup(input, i);
      if (g) {
        flush();
        segments.push(...parseInline(g.content, ctx));
        i = g.end;
        continue;
      }
    }

    buffer += ch;
    i++;
  }

  flush();
  return normalizeWhitespace(segments);
}

function normalizeWhitespace(segments: ResumeSegment[]): ResumeSegment[] {
  return segments
    .map((s) => ({
      ...s,
      text: s.text.replace(/[ \t\r\f\v]+/g, " "),
    }))
    .filter((s) => s.text.length > 0);
}

/** Flatten segments into plain text (useful for PDF output / SEO). */
export function segmentsToText(segments: ResumeSegment[]): string {
  return segments
    .map((s) => s.text)
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

/** Extract single-arg command like \name{...}. */
function extractCommandArg(tex: string, command: string): string | null {
  const re = new RegExp(`\\\\${command}(?![a-zA-Z])`);
  const match = re.exec(tex);
  if (!match) return null;
  const g = readBraceGroup(tex, match.index + match[0].length);
  return g ? g.content.trim() : null;
}

/** Split contact line by `|` or `$|$` while preserving links. */
function splitContactSegments(raw: string): ResumeSegment[][] {
  const parts: string[] = [];
  let current = "";
  let braceDepth = 0;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "{") braceDepth++;
    else if (ch === "}") braceDepth = Math.max(0, braceDepth - 1);

    if (braceDepth === 0 && raw.slice(i, i + 3) === "$|$") {
      parts.push(current.trim());
      current = "";
      i += 2;
      continue;
    }
    if (braceDepth === 0 && ch === "|") {
      parts.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  if (current.trim()) parts.push(current.trim());
  return parts.map((p) => parseInline(p)).filter((segs) => segs.length > 0);
}

/** Parse a single \section{...} body into paragraphs, structured entries, and list items. */
function parseSectionBody(body: string): Pick<ResumeSection, "paragraphs" | "entries" | "items"> {
  const paragraphs: ResumeSegment[][] = [];
  const entries: ResumeEntry[] = [];
  const items: ResumeSegment[][] = [];

  let currentEntry: ResumeEntry | null = null;
  let i = 0;
  let textBuf = "";

  const flushParagraphs = () => {
    const trimmed = textBuf.trim();
    textBuf = "";
    if (!trimmed) return;
    for (const block of trimmed.split(/\n\s*\n+/)) {
      const clean = block.replace(/\s*\n\s*/g, " ").trim();
      if (!clean) continue;
      // Ignore layout-only commands left over
      const segs = parseInline(clean);
      const plain = segmentsToText(segs);
      if (plain) paragraphs.push(segs);
    }
  };

  while (i < body.length) {
    // \resumeSubheading{a}{b}{c}{d}
    if (body.startsWith("\\resumeSubheading", i) && !/[a-zA-Z]/.test(body[i + 17] || "")) {
      flushParagraphs();
      const pos = i + 17;
      const g1 = readBraceGroup(body, pos);
      const g2 = g1 ? readBraceGroup(body, g1.end) : null;
      const g3 = g2 ? readBraceGroup(body, g2.end) : null;
      const g4 = g3 ? readBraceGroup(body, g3.end) : null;
      if (g1 && g2 && g3 && g4) {
        currentEntry = {
          kind: "subheading",
          title: parseInline(g1.content),
          right: parseInline(g2.content),
          organization: parseInline(g3.content),
          location: parseInline(g4.content),
          bullets: [],
        };
        entries.push(currentEntry);
        i = g4.end;
        continue;
      }
    }

    // \resumeProjectHeading{a}{b}
    if (body.startsWith("\\resumeProjectHeading", i) && !/[a-zA-Z]/.test(body[i + 21] || "")) {
      flushParagraphs();
      const pos = i + 21;
      const g1 = readBraceGroup(body, pos);
      const g2 = g1 ? readBraceGroup(body, g1.end) : null;
      if (g1 && g2) {
        currentEntry = {
          kind: "project",
          title: parseInline(g1.content),
          right: parseInline(g2.content),
          bullets: [],
        };
        entries.push(currentEntry);
        i = g2.end;
        continue;
      }
    }

    // \resumeItem{...}
    if (body.startsWith("\\resumeItem", i) && !/[a-zA-Z]/.test(body[i + 11] || "")) {
      flushParagraphs();
      const g = readBraceGroup(body, i + 11);
      if (g) {
        const segs = parseInline(g.content);
        if (segmentsToText(segs)) {
          if (currentEntry) currentEntry.bullets.push(segs);
          else items.push(segs);
        }
        i = g.end;
        continue;
      }
    }

    // \resumeItemListStart / \resumeItemListEnd / \resumeSubHeadingListStart / End
    const listMacroMatch = body
      .slice(i)
      .match(/^\\resume(?:ItemListStart|ItemListEnd|SubHeadingListStart|SubHeadingListEnd)/);
    if (listMacroMatch) {
      flushParagraphs();
      i += listMacroMatch[0].length;
      continue;
    }

    // \begin{itemize} ... \end{itemize}
    if (body.startsWith("\\begin{itemize}", i)) {
      flushParagraphs();
      let endIdx = body.indexOf("\\end{itemize}", i + 15);
      if (endIdx === -1) endIdx = body.length;
      let inner = body.slice(i + 15, endIdx).trim();
      // Remove optional [leftmargin=...] argument right after \begin{itemize}
      if (inner.startsWith("[")) {
        const closeBracket = inner.indexOf("]");
        if (closeBracket !== -1) inner = inner.slice(closeBracket + 1).trim();
      }
      // Split on \item
      const rawItems = inner.split(/\\item(?![a-zA-Z])/).slice(1);
      for (const rawItem of rawItems) {
        let cleaned = rawItem.trim();
        // If item contains \\ line breaks (e.g., Technical Skills block), emit each line as an item
        const unwrapSmall = cleaned.match(/^\\small\s*\{([\s\S]*)\}$/);
        if (unwrapSmall) {
          let innerSmall = unwrapSmall[1].trim();
          const unwrapItem = innerSmall.match(/^\\item\s*\{([\s\S]*)\}$/);
          if (unwrapItem) innerSmall = unwrapItem[1].trim();
          cleaned = innerSmall;
        }
        const lines = cleaned.split(/\\\\/);
        for (const line of lines) {
          const single = line.replace(/\s*\n\s*/g, " ").trim();
          if (!single) continue;
          const segs = parseInline(single);
          if (segmentsToText(segs)) {
            if (currentEntry) currentEntry.bullets.push(segs);
            else items.push(segs);
          }
        }
      }
      i = Math.min(endIdx + 13, body.length);
      continue;
    }

    textBuf += body[i];
    i++;
  }

  flushParagraphs();
  return { paragraphs, entries, items };
}

/** Parse the master LaTeX resume from `resume/resume.tex`. */
export function getParsedResume(): ParsedResume {
  const rawTex = fs.readFileSync(RESUME_PATH, "utf-8");
  const stat = fs.statSync(RESUME_PATH);
  const cleaned = stripComments(rawTex);

  // Use content inside \begin{document}...\end{document} if present
  const docStart = cleaned.indexOf("\\begin{document}");
  const docEnd = cleaned.indexOf("\\end{document}");
  const docBody =
    docStart !== -1 && docEnd !== -1
      ? cleaned.slice(docStart + 16, docEnd)
      : cleaned;

  const rawName = extractCommandArg(docBody, "name") || "Vaibhav Kushwaha";
  const rawTagline = extractCommandArg(docBody, "tagline") || "";
  const rawContact = extractCommandArg(docBody, "contact") || "";

  // Locate all \section{...} or \section*{...}
  const sections: ResumeSection[] = [];
  const sectionRegex = /\\section\*?\s*/g;
  const markers: { title: string; start: number; contentStart: number }[] = [];

  let match: RegExpExecArray | null;
  while ((match = sectionRegex.exec(docBody)) !== null) {
    const g = readBraceGroup(docBody, match.index + match[0].length);
    if (g) {
      markers.push({
        title: segmentsToText(parseInline(g.content)),
        start: match.index,
        contentStart: g.end,
      });
    }
  }

  for (let idx = 0; idx < markers.length; idx++) {
    const cur = markers[idx];
    const nextStart = idx + 1 < markers.length ? markers[idx + 1].start : docBody.length;
    const sectionBody = docBody.slice(cur.contentStart, nextStart);
    const parsed = parseSectionBody(sectionBody);
    sections.push({
      title: cur.title,
      ...parsed,
    });
  }

  return {
    source: "latex",
    name: segmentsToText(parseInline(rawName)),
    tagline: parseInline(rawTagline),
    contact: splitContactSegments(rawContact),
    sections,
    rawTex,
    updatedAt: stat.mtime.toISOString(),
  };
}
