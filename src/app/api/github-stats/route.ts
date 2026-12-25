import { NextResponse } from "next/server";
import { CODOLIO_GITHUB_API, STATS } from "@/data/portfolio";

export const revalidate = 3600;

export interface GitHubStatsResponse {
  live: boolean;
  source: "codolio" | "fallback";
  handle: string;
  commits: number;
  contributions: number;
  activeDays: number;
  pushEvents: number;
  updatedAt: string | null;
}

function buildFallback(): GitHubStatsResponse {
  return {
    live: false,
    source: "fallback",
    handle: "ProfessorAuggie",
    commits: STATS.githubFallback.commits,
    contributions: STATS.githubFallback.contributions,
    activeDays: STATS.githubFallback.activeDays,
    pushEvents: STATS.githubFallback.pushEvents,
    updatedAt: null,
  };
}

export async function GET() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const res = await fetch(CODOLIO_GITHUB_API, {
      next: { revalidate: 3600 },
      signal: controller.signal,
      headers: {
        Accept: "application/json",
      },
    });
    clearTimeout(timeout);

    if (!res.ok) {
      return NextResponse.json(buildFallback(), {
        headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" },
      });
    }

    const json = await res.json();
    const data = json?.data;

    if (!data || typeof data !== "object") {
      return NextResponse.json(buildFallback(), {
        headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" },
      });
    }

    const commits = Number(data.commitCounts);
    const contributions = Number(data.totalContributions);
    const activeDays = Number(data.totalActiveDays);
    const pushEvents = Number(data.pushRequestsCount);

    const payload: GitHubStatsResponse = {
      live: true,
      source: "codolio",
      handle: typeof data.githubProfile === "string" ? data.githubProfile : "ProfessorAuggie",
      commits: Number.isFinite(commits) && commits > 0 ? commits : STATS.githubFallback.commits,
      contributions:
        Number.isFinite(contributions) && contributions > 0
          ? contributions
          : STATS.githubFallback.contributions,
      activeDays:
        Number.isFinite(activeDays) && activeDays > 0
          ? activeDays
          : STATS.githubFallback.activeDays,
      pushEvents:
        Number.isFinite(pushEvents) && pushEvents >= 0
          ? pushEvents
          : STATS.githubFallback.pushEvents,
      updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : null,
    };

    return NextResponse.json(payload, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
  } catch {
    return NextResponse.json(buildFallback(), {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" },
    });
  }
}
