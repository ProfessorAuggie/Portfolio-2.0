"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Activity, Award, GitCommitHorizontal, Flame, TrendingUp } from "lucide-react";
import { CODING_PROFILES, STATS } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";
import type { GitHubStatsResponse } from "@/app/api/github-stats/route";

function WidgetImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <span className="font-mono text-[11px] text-[var(--muted)] text-center px-3 py-4">
        {alt} temporarily unavailable
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function useCountUp(target: number, start: boolean, durationMs = 1100) {
  const { reducedMotion, recruiterMode } = usePortfolio();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (reducedMotion || recruiterMode) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const t0 = performance.now();

    const step = (now: number) => {
      const elapsed = now - t0;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, start, durationMs, reducedMotion, recruiterMode]);

  return value;
}

function DiagnosticRing({
  label,
  value,
  sublabel,
  percent,
  active,
}: {
  label: string;
  value: number;
  sublabel: string;
  percent: number;
  active: boolean;
}) {
  const animated = useCountUp(value, active);
  const { reducedMotion, recruiterMode } = usePortfolio();
  const r = 46;
  const circumference = 2 * Math.PI * r;
  const shownPercent = active ? Math.max(0, Math.min(100, percent)) : 0;
  const strokeDashoffset = circumference - (shownPercent / 100) * circumference;

  return (
    <div className="armor-panel p-5 flex flex-col items-center text-center">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle
            cx="56"
            cy="56"
            r={r}
            fill="none"
            stroke="var(--line)"
            strokeWidth="7"
          />
          <circle
            cx="56"
            cy="56"
            r={r}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="7"
            strokeLinecap="butt"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              transition:
                reducedMotion || recruiterMode
                  ? "none"
                  : "stroke-dashoffset 1000ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-bold text-[var(--ink-strong)] leading-none">
            {animated.toLocaleString()}
          </span>
        </div>
      </div>
      <h3 className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
        {label}
      </h3>
      <p className="mt-1 text-xs text-[var(--muted)]">{sublabel}</p>
    </div>
  );
}

export function Stats() {
  const { theme, reducedMotion } = usePortfolio();
  const isDark = theme === "dark";
  const statsTheme = isDark ? "tokyonight" : "default";
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [github, setGithub] = useState<GitHubStatsResponse>({
    live: false,
    source: "fallback",
    handle: "ProfessorAuggie",
    commits: STATS.githubFallback.commits,
    contributions: STATS.githubFallback.contributions,
    activeDays: STATS.githubFallback.activeDays,
    pushEvents: STATS.githubFallback.pushEvents,
    updatedAt: null,
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/github-stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubStatsResponse | null) => {
        if (active && data && typeof data.commits === "number") {
          setGithub(data);
        }
      })
      .catch(() => {
        // Keep docx fallback values
      });
    return () => {
      active = false;
    };
  }, []);

  const maxTopic = STATS.topDsaTopics[0]?.count || 1;
  const featuredProfiles = CODING_PROFILES.filter((p) => p.featured);
  const otherProfiles = CODING_PROFILES.filter((p) => !p.featured);
  const codolioProfile = CODING_PROFILES.find((p) => p.name === "Codolio");

  const animatedCommits = useCountUp(github.commits, inView);
  const animatedContributions = useCountUp(github.contributions, inView);
  const animatedGhDays = useCountUp(github.activeDays, inView);
  const animatedLcRating = useCountUp(STATS.leetCode.rating, inView);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative py-20 sm:py-28 border-b border-[var(--line)] hq-grid-bg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="DIAGNOSTICS // 06"
          title="Suit Diagnostics"
          subtitle="Coding volume, competitive ratings, and live GitHub activity synced from Codolio."
        />

        {/* Primary Rings */}
        <div className="grid gap-5 grid-cols-2 lg:grid-cols-4 mb-8">
          <DiagnosticRing
            label="Questions Solved"
            value={STATS.totalQuestionsSolved}
            sublabel="Across all platforms"
            percent={92}
            active={inView}
          />
          <DiagnosticRing
            label="DSA Problems"
            value={STATS.dsaProblems}
            sublabel={`CP: ${STATS.competitiveProblems} problems`}
            percent={88}
            active={inView}
          />
          <DiagnosticRing
            label="Active Days"
            value={STATS.activeDays}
            sublabel={`${STATS.contests} contests logged`}
            percent={82}
            active={inView}
          />
          <DiagnosticRing
            label="Awards & Badges"
            value={STATS.awardsAndBadges}
            sublabel={`Code360: ${STATS.code360Rating}`}
            percent={78}
            active={inView}
          />
        </div>

        {/* Detailed Breakdown */}
        <div className="grid gap-6 lg:grid-cols-12 mb-10">
          {/* DSA Breakdown + Topics */}
          <Reveal className="lg:col-span-7">
            <div className="armor-panel p-6 h-full space-y-6">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--ink-strong)]">
                    DSA Breakdown
                  </h3>
                  <span className="font-mono text-xs text-[var(--accent)]">
                    Total: {STATS.dsaProblems.toLocaleString()}
                  </span>
                </div>

                {/* Stacked bar */}
                <div className="flex h-3 w-full overflow-hidden border border-[var(--line)] bg-[var(--bg)]">
                  {STATS.dsaBreakdown.map((tier, idx) => (
                    <div
                      key={tier.label}
                      style={{
                        width: `${tier.percent}%`,
                        opacity: idx === 0 ? 0.55 : idx === 1 ? 0.85 : 1,
                      }}
                      className="h-full bg-[var(--accent)]"
                      title={`${tier.label}: ${tier.count} (${tier.percent}%)`}
                    />
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {STATS.dsaBreakdown.map((tier) => (
                    <div
                      key={tier.label}
                      className="border border-[var(--line)] bg-[var(--bg)] p-3"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                        {tier.label}
                      </div>
                      <div className="mt-1 font-display text-2xl font-bold text-[var(--ink-strong)] leading-none">
                        {tier.count}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-[var(--accent)]">
                        {tier.percent}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--line)] pt-5">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
                  Top DSA Topics
                </h4>
                <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {STATS.topDsaTopics.map((topic) => (
                    <div key={topic.name} className="space-y-1">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="text-[var(--ink)]">{topic.name}</span>
                        <span className="text-[var(--muted)]">{topic.count}</span>
                      </div>
                      <div className="h-1.5 w-full bg-[var(--bg)] border border-[var(--line)]/60 overflow-hidden">
                        <div
                          className="h-full bg-[var(--accent)]"
                          style={{ width: `${Math.round((topic.count / maxTopic) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Live GitHub + LeetCode/Code360 */}
          <Reveal delayMs={80} className="lg:col-span-5 flex flex-col gap-6">
            <div className="armor-panel p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <GitCommitHorizontal className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--ink-strong)]">
                    GitHub Telemetry
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      github.live ? "bg-[var(--success)]" : "bg-[var(--accent)]"
                    }`}
                    aria-hidden="true"
                  />
                  {github.live ? "Live" : "Snapshot"}
                </span>
              </div>

              <p className="font-mono text-xs text-[var(--muted)] mb-4">@{github.handle}</p>

              <div className="grid grid-cols-2 gap-3">
                <div className="border border-[var(--line)] bg-[var(--bg)] p-3.5">
                  <div className="font-display text-3xl font-bold text-[var(--ink-strong)] leading-none">
                    {animatedCommits.toLocaleString()}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    Commits
                  </div>
                </div>
                <div className="border border-[var(--line)] bg-[var(--bg)] p-3.5">
                  <div className="font-display text-3xl font-bold text-[var(--ink-strong)] leading-none">
                    {animatedContributions.toLocaleString()}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    Contributions
                  </div>
                </div>
                <div className="border border-[var(--line)] bg-[var(--bg)] p-3.5">
                  <div className="font-display text-3xl font-bold text-[var(--ink-strong)] leading-none">
                    {animatedGhDays.toLocaleString()}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    Active Days
                  </div>
                </div>
                <div className="border border-[var(--line)] bg-[var(--bg)] p-3.5">
                  <div className="font-display text-3xl font-bold text-[var(--ink-strong)] leading-none">
                    {github.pushEvents}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    Push Events
                  </div>
                </div>
              </div>
            </div>

            <div className="armor-panel p-6 flex-1">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--ink-strong)]">
                  Contest Ratings
                </h3>
              </div>

              <div className="space-y-3">
                <div className="border border-[var(--line)] bg-[var(--bg)] p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                      LeetCode
                    </div>
                    <div className="text-xs text-[var(--muted)] mt-0.5">
                      {STATS.leetCode.globalRankLabel} · {STATS.leetCode.contests} contests
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-3xl font-bold text-[var(--ink-strong)] leading-none">
                      {animatedLcRating}
                    </div>
                    <div className="font-mono text-[10px] text-[var(--muted)] mt-0.5">
                      Peak {STATS.leetCode.peakRating}
                    </div>
                  </div>
                </div>

                <div className="border border-[var(--line)] bg-[var(--bg)] p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                      Code360
                    </div>
                    <div className="text-xs text-[var(--muted)] mt-0.5">
                      Competitive Rating
                    </div>
                  </div>
                  <div className="font-display text-3xl font-bold text-[var(--ink-strong)] leading-none">
                    {STATS.code360Rating}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* External Widgets & Badges (hidden in Recruiter Mode) */}
        <div className="hq-decorative space-y-6 mb-10">
          {/* LeetCode Stats Card & Badge Showcase */}
          <div className="armor-panel p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                <span>LeetCode Statistics</span>
              </h3>
              <a
                href="https://leetcode.com/professorauggie/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
              >
                @professorauggie
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="grid gap-4 md:grid-cols-2 items-center">
              <div className="border border-[var(--line)] bg-[var(--bg)] p-4 flex items-center justify-center min-h-[190px]">
                <WidgetImage
                  src={`https://leetcard.jacoblin.cool/professorauggie?theme=${isDark ? "dark" : "light"}`}
                  alt="LeetCode Stats Card"
                  className="max-w-full h-auto object-contain"
                />
              </div>
              <div className="border border-[var(--line)] bg-[var(--bg)] p-4 flex items-center justify-center min-h-[190px]">
                <WidgetImage
                  src={`https://leetcode-badge-showcase.vercel.app/api?username=professorauggie&theme=transparent&animated=${!reducedMotion}`}
                  alt="LeetCode Badge Showcase"
                  className="max-w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* GitHub Trophies, Stats Card & Streak Stats */}
          <div className="armor-panel p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                <Flame className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Trophies &amp; Streaks</span>
              </h3>
              <a
                href="https://github.com/ProfessorAuggie"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
              >
                @ProfessorAuggie
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="w-full min-w-0 border border-[var(--line)] bg-[var(--bg)] p-4 flex justify-center">
              <WidgetImage
                src={`https://github-profile-trophy-fork-two.vercel.app/?username=ProfessorAuggie&theme=${statsTheme}&margin-w=15&margin-h=15`}
                alt="GitHub Profile Trophies"
                className="max-w-full h-auto"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="border border-[var(--line)] bg-[var(--bg)] p-4 flex items-center justify-center min-h-[160px]">
                <WidgetImage
                  src={`https://github-readme-stats.vercel.app/api?username=ProfessorAuggie&show_icons=true&theme=${statsTheme}&hide_border=true&bg_color=00000000`}
                  alt="GitHub Stats Card"
                  className="max-w-full h-auto object-contain"
                />
              </div>
              <div className="border border-[var(--line)] bg-[var(--bg)] p-4 flex items-center justify-center min-h-[160px]">
                <WidgetImage
                  src={`https://github-readme-streak-stats.herokuapp.com/?user=ProfessorAuggie&theme=${statsTheme}&hide_border=true&background=transparent`}
                  alt="GitHub Streak Stats"
                  className="max-w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Contest Ratings & Shields.io Badges */}
          <div className="armor-panel p-5 sm:p-6 space-y-4">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)] border-b border-[var(--line)] pb-3">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Contest Ratings &amp; Badges</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                {
                  label: "LeetCode Standing",
                  badge:
                    "https://img.shields.io/badge/LeetCode-Top%204.5%25-orange?style=flat-square&logo=leetcode&logoColor=white",
                  alt: "LeetCode Badge",
                },
                {
                  label: "CodeChef Rating",
                  badge:
                    "https://img.shields.io/badge/CodeChef-3%E2%98%85%20(1650)-brown?style=flat-square&logo=codechef&logoColor=white",
                  alt: "CodeChef Badge",
                },
                {
                  label: "GitHub Contributions",
                  badge: `https://img.shields.io/badge/GitHub-${github.commits}%20Commits-6366f1?style=flat-square&logo=github&logoColor=white`,
                  alt: "GitHub Badge",
                },
                {
                  label: "CodeStudio",
                  badge:
                    "https://img.shields.io/badge/CodeStudio-1924%20(Specialist)-f05a28?style=flat-square&logo=codingninjas&logoColor=white",
                  alt: "CodeStudio Badge",
                },
              ].map(({ label, badge, alt }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center gap-2.5 border border-[var(--line)] bg-[var(--bg)] p-3.5"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] text-center">
                    {label}
                  </span>
                  <WidgetImage src={badge} alt={alt} className="h-5" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Coding Profiles Grid */}
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProfiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="armor-panel-sm p-5 flex items-center justify-between gap-3 group"
              >
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--ink-strong)] group-hover:text-[var(--accent)] transition-colors">
                    {profile.name}
                  </h3>
                  <p className="font-mono text-xs text-[var(--muted)]">{profile.handle}</p>
                  {profile.note && (
                    <p className="mt-1 font-mono text-[10px] text-[var(--accent)]">
                      {profile.note}
                    </p>
                  )}
                </div>
                <ArrowUpRight className="h-5 w-5 text-[var(--accent)] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {otherProfiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <span>{profile.name}</span>
                <span className="text-[var(--muted)]">{profile.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>

          {codolioProfile && (
            <div className="armor-panel p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                  Codolio // Unified Dashboard
                </p>
                <p className="mt-1 text-sm text-[var(--ink)]">
                  All platform stats, DSA topic analysis, contest rating charts, activity heatmap, and awards in one place.
                </p>
              </div>
              <a
                href={codolioProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] font-semibold text-[var(--accent-contrast)] hover:brightness-110 transition-all"
              >
                <span>Open Dashboard</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
