"use client";

import React, { useState } from "react";
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Loader2, Mail, Send } from "lucide-react";
import { CONTACT } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

type FormStatus = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // hidden spam honeypot
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      const input = document.createElement("input");
      input.value = CONTACT.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      const data = (await res.json().catch(() => null)) as {
        status?: string;
        message?: string;
      } | null;

      if (res.ok && data?.status === "ok") {
        setStatus("success");
        setFeedback("Signal received and logged. I will reply as soon as I can.");
        setName("");
        setEmail("");
        setMessage("");
        setWebsite("");
      } else {
        setStatus("error");
        setFeedback(
          data?.message ||
            "Signal could not be confirmed by the server. Please email me directly."
        );
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while sending signal. Please try again or email directly.");
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="COMM LINK // 07"
          title="Send A Signal"
          subtitle="I'll reply as soon as I figure out why line 42 is throwing an error."
        />

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="armor-panel p-6 sm:p-8 space-y-5"
              noValidate={false}
            >
              {/* Hidden honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name / Gamer Tag / Stack Overflow username"
                    className="w-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink-strong)] placeholder:text-[var(--muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink-strong)] placeholder:text-[var(--muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={5}
                  maxLength={4000}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Offer me a job, talk system design, point out a typo, or just say hi..."
                  className="w-full resize-y border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink-strong)] placeholder:text-[var(--muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {/* Status Banner */}
              <div aria-live="polite" role="status">
                {status === "sending" && (
                  <div className="flex items-center gap-2.5 border border-[var(--line-strong)] bg-[var(--accent-soft)] px-4 py-3 font-mono text-xs text-[var(--accent)]">
                    <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
                    <span>Transmitting signal to HQ...</span>
                  </div>
                )}

                {status === "success" && (
                  <div className="flex items-center gap-2.5 border border-[var(--success)]/50 bg-[var(--success-bg)] px-4 py-3 text-sm text-[var(--success)]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                )}

                {status === "error" && (
                  <div className="flex items-center gap-2.5 border border-[var(--danger)]/50 bg-[var(--danger-bg)] px-4 py-3 text-sm text-[var(--danger)]">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="font-mono text-[11px] text-[var(--muted)]">
                  No spam, no trackers. Direct JSON relay.
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-contrast)] hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                >
                  {status === "sending" ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{status === "sending" ? "Sending..." : "Send Signal"}</span>
                </button>
              </div>
            </form>
          </Reveal>

          {/* Direct Channels */}
          <Reveal delayMs={80} className="lg:col-span-5 space-y-5">
            <div className="armor-panel p-6 sm:p-8 space-y-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
                  Direct Communication
                </p>
                <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-[var(--ink-strong)]">
                  Get In Touch
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
                  Whether you have a vacancy, want to talk system design, Web3 protocols, or competitive coding — feel free to write.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[var(--accent)] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-contrast)] hover:brightness-110 transition-all"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send Direct Email
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full inline-flex items-center justify-center gap-2 border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                      Copied {CONTACT.email}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy {CONTACT.email}
                    </>
                  )}
                </button>
              </div>

              <div className="border-t border-[var(--line)] pt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[var(--line)] bg-[var(--bg)] px-4 py-3 flex items-center justify-between gap-2 hover:border-[var(--accent)] transition-colors group"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                      LinkedIn
                    </div>
                    <div className="text-sm font-medium text-[var(--ink-strong)] group-hover:text-[var(--accent)]">
                      {CONTACT.linkedinHandle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                </a>

                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[var(--line)] bg-[var(--bg)] px-4 py-3 flex items-center justify-between gap-2 hover:border-[var(--accent)] transition-colors group"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                      GitHub
                    </div>
                    <div className="text-sm font-medium text-[var(--ink-strong)] group-hover:text-[var(--accent)]">
                      {CONTACT.githubHandle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
