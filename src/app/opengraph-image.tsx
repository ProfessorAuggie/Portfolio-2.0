import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Vaibhav Kushwaha — Software Engineer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1E1E1C",
          padding: "56px 64px",
          color: "#D8CBB3",
          fontFamily: "sans-serif",
          backgroundImage:
            "linear-gradient(rgba(108,151,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(108,151,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid rgba(108,151,255,0.45)",
            paddingBottom: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                border: "2px solid #6C97FF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "24px",
                color: "#6C97FF",
              }}
            >
              VK
            </div>
            <span style={{ fontSize: "20px", letterSpacing: "0.18em", color: "#6C97FF" }}>
              CODER&apos;S HQ // DOSSIER
            </span>
          </div>
          <span style={{ fontSize: "18px", opacity: 0.78 }}>@ProfessorAuggie</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "84px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1 }}>
            VAIBHAV KUSHWAHA
          </div>
          <div style={{ fontSize: "30px", color: "#6C97FF", fontWeight: 600 }}>
            Java &amp; Spring Boot · Distributed Systems · 2,179+ DSA Solved
          </div>
          <div style={{ fontSize: "22px", opacity: 0.84, maxWidth: "900px" }}>
            Software engineering portfolio, system design case files, and live coding diagnostics.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "40px",
            borderTop: "1px solid rgba(216,203,179,0.25)",
            paddingTop: "20px",
            fontSize: "20px",
          }}
        >
          <span>2,482 Questions</span>
          <span>4,000+ Community</span>
          <span>50+ Technical Articles</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
