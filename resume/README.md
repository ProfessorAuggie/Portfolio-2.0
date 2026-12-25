# Master Resume (`resume.tex`)

This folder is the **single source of truth** for the portfolio's resume views:

- `/resume` — printable web resume page
- Hire Me pop-up → **Resume** tab — quick inline preview
- `/api/resume-pdf` — dynamically generated downloadable PDF (`Vaibhav_Kushwaha_Resume.pdf`)
- `/api/resume` — JSON representation parsed directly from `resume/resume.tex`

## How to update

1. Replace or edit `resume/resume.tex` with your updated LaTeX code.
2. Push to `main` on GitHub (or run `npm run dev` locally).
3. The portfolio automatically parses `resume/resume.tex` and updates `/resume`, the Hire Me modal preview, and the downloadable PDF.

## Supported LaTeX syntax

- Header macros: `\name{...}`, `\tagline{...}`, `\contact{...}`
- Sections: `\section{...}` (also supports `\section*{...}`)
- Experience / Education entries: `\resumeSubheading{Title}{Dates}{Organization}{Location}`
- Project entries: `\resumeProjectHeading{Title | Tech}{Link or Date}`
- Bullets: `\resumeItem{...}` or standard `\begin{itemize} \item ... \end{itemize}`
- Inline formatting: `\textbf{...}`, `\textit{...}`, `\emph{...}`, `\href{url}{label}`, `\small{...}`
- Standard escapes: `\&`, `\%`, `\$`, `\_`, `\#`, `--`, `---`, `\\`
- Comments starting with `%` are ignored automatically.
