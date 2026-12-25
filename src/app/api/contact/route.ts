import { NextRequest, NextResponse } from "next/server";
import { CONTACT_SCRIPT_URL } from "@/data/portfolio";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { status: "error", message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { status: "error", message: "Invalid request body." },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const message = typeof record.message === "string" ? record.message.trim() : "";
  const website = typeof record.website === "string" ? record.website.trim() : "";

  // Honeypot spam trap — do not forward to Apps Script
  if (website.length > 0) {
    return NextResponse.json(
      { status: "error", message: "Submission rejected." },
      { status: 400 }
    );
  }

  if (!name || name.length > 120) {
    return NextResponse.json(
      { status: "error", message: "Please provide a valid name." },
      { status: 400 }
    );
  }

  if (!email || !EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json(
      { status: "error", message: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (!message || message.length < 5 || message.length > 4000) {
    return NextResponse.json(
      { status: "error", message: "Please enter a message (at least 5 characters)." },
      { status: 400 }
    );
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    const upstream = await fetch(CONTACT_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, message, website }),
      redirect: "follow",
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!upstream.ok) {
      return NextResponse.json(
        { status: "error", message: "Signal relay returned an error. Please email directly." },
        { status: 502 }
      );
    }

    const rawText = await upstream.text();
    let parsed: Record<string, unknown> | null = null;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { status: "error", message: "Unexpected reply from signal relay. Please email directly." },
        { status: 502 }
      );
    }

    if (parsed?.status === "ok") {
      return NextResponse.json({ status: "ok" });
    }

    return NextResponse.json(
      {
        status: "error",
        message:
          typeof parsed?.message === "string" && parsed.message.trim()
            ? parsed.message.trim()
            : "Message was not confirmed by the server. Please email directly.",
      },
      { status: 502 }
    );
  } catch {
    return NextResponse.json(
      { status: "error", message: "Could not reach the signal relay. Please try again or email directly." },
      { status: 502 }
    );
  }
}
