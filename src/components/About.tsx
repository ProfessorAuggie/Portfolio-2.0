import Image from "next/image";
import { Award, GraduationCap, MapPin, Terminal } from "lucide-react";
import { ABOUT } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 border-b border-[var(--line)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader code="DOSSIER // 01" title={ABOUT.title} subtitle={ABOUT.subtitle} />

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left: Hero Origin File text + Education + Certificates */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <div className="armor-panel p-6 sm:p-8 space-y-4 text-[var(--ink)] leading-relaxed">
                {ABOUT.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? "text-[var(--ink-strong)] text-base sm:text-[17px]" : "text-base"}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2">
              <Reveal delayMs={80}>
                <div className="armor-panel-sm p-5 sm:p-6 h-full">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)] mb-4">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Education</span>
                  </div>
                  <div className="space-y-4">
                    {ABOUT.education.map((edu) => (
                      <div key={edu.degree} className="border-l-2 border-[var(--line-strong)] pl-3.5">
                        <h3 className="font-semibold text-[var(--ink-strong)] text-sm sm:text-[15px]">
                          {edu.degree}
                        </h3>
                        <p className="text-sm text-[var(--ink)] mt-0.5">{edu.school}</p>
                        <p className="font-mono text-[11px] text-[var(--muted)] mt-1">{edu.period}</p>
                        {edu.details && (
                          <ul className="mt-1.5 space-y-0.5 font-mono text-[11px] text-[var(--muted)]">
                            {edu.details.map((d) => (
                              <li key={d}>{d}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={140}>
                <div className="armor-panel-sm p-5 sm:p-6 h-full">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)] mb-4">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>Certificates &amp; Recognition</span>
                  </div>
                  <ul className="space-y-3">
                    {ABOUT.credentials.map((cred) => (
                      <li key={cred.title} className="border-b border-[var(--line)]/60 pb-2.5 last:border-b-0 last:pb-0">
                        <p className="text-sm font-medium text-[var(--ink-strong)]">{cred.title}</p>
                        <div className="mt-0.5 flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted)]">
                          <span>{cred.issuer}</span>
                          <span className="shrink-0 text-[var(--accent)]">{cred.date}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right: Photo + Security ID Card */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal delayMs={100}>
              <div className="armor-panel overflow-hidden">
                <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-2.5 bg-[var(--surface-elevated)]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                    HQ Access Badge
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    {ABOUT.idCard.clearance}
                  </span>
                </div>

                <div className="p-5 flex items-center gap-4 border-b border-[var(--line)]">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-[var(--line-strong)] bg-[var(--bg)]">
                    <Image
                      src="/images/vaibhav-portrait.webp"
                      alt="Vaibhav Kushwaha formal portrait"
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--ink-strong)] leading-tight">
                      {ABOUT.idCard.fullName}
                    </h3>
                    <p className="font-mono text-xs text-[var(--accent)] mt-0.5">
                      @{ABOUT.idCard.callsign}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--muted)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                      <span className="truncate">{ABOUT.idCard.base}</span>
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-px bg-[var(--line)] font-mono text-xs">
                  <div className="bg-[var(--surface)] px-4 py-3">
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Focus</dt>
                    <dd className="mt-1 text-[var(--ink-strong)]">{ABOUT.idCard.specialization}</dd>
                  </div>
                  <div className="bg-[var(--surface)] px-4 py-3">
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">First Keypress</dt>
                    <dd className="mt-1 text-[var(--ink-strong)]">{ABOUT.idCard.firstKeypress}</dd>
                  </div>
                  <div className="col-span-2 bg-[var(--surface)] px-4 py-3 flex items-center justify-between gap-2">
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] flex items-center gap-1.5">
                      <Terminal className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                      Direct Mail
                    </dt>
                    <dd className="text-[var(--accent)] truncate">{ABOUT.idCard.email}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <Reveal delayMs={180}>
              <figure className="armor-panel overflow-hidden">
                <div className="relative aspect-[3/4] w-full bg-[var(--bg)]">
                  <Image
                    src="/images/vaibhav-field.webp"
                    alt="Vaibhav Kushwaha outdoors"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                  <div
                    className="hq-decorative pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)]/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between gap-3 bg-[var(--bg)]/70 backdrop-blur-sm border-t border-[var(--line)]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-strong)]">
                      Field Photo // Origin File
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      VK-01
                    </span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
