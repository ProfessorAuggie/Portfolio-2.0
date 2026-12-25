"use client";

import React from "react";
import { Calendar, Users } from "lucide-react";
import { C_SQUARE_CLUB } from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioProvider";
import { Modal } from "@/components/Modal";

export function CSquareModal() {
  const { clubModalOpen, closeClubModal } = usePortfolio();

  return (
    <Modal
      open={clubModalOpen}
      onClose={closeClubModal}
      title={`${C_SQUARE_CLUB.name} — Events & Team`}
      subtitle={`Executive Leadership // ${C_SQUARE_CLUB.location}`}
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-8">
        <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed">
          {C_SQUARE_CLUB.overview}
        </p>

        {/* Featured Events */}
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)] mb-4">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Featured Initiatives</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {C_SQUARE_CLUB.events.map((ev) => (
              <div
                key={ev.title}
                className="border border-[var(--line-strong)] bg-[var(--bg)] p-5 space-y-2"
              >
                <span className="inline-block border border-[var(--line)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  {ev.badge}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--ink-strong)]">
                  {ev.title}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{ev.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Full Team Roster */}
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)] mb-4">
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Club Leadership Officers</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {C_SQUARE_CLUB.teamGroups.map((group) => (
              <div
                key={group.role}
                className="border border-[var(--line)] bg-[var(--surface)] p-4"
              >
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                  {group.role}
                </h4>
                <p className="text-sm text-[var(--ink-strong)] leading-relaxed">
                  {group.members.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
