"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface PortfolioContextValue {
  theme: Theme;
  toggleTheme: () => void;
  recruiterMode: boolean;
  toggleRecruiterMode: () => void;
  reducedMotion: boolean;
  hireMeOpen: boolean;
  openHireMe: (tab?: "skills" | "resume") => void;
  closeHireMe: () => void;
  hireMeTab: "skills" | "resume";
  setHireMeTab: (tab: "skills" | "resume") => void;
  clubModalOpen: boolean;
  openClubModal: () => void;
  closeClubModal: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hireMeOpen, setHireMeOpen] = useState(false);
  const [hireMeTab, setHireMeTab] = useState<"skills" | "resume">("skills");
  const [clubModalOpen, setClubModalOpen] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("vk-theme");
      const nextTheme: Theme = savedTheme === "light" ? "light" : "dark";
      setTheme(nextTheme);
      document.documentElement.setAttribute("data-theme", nextTheme);

      const savedRecruiter = localStorage.getItem("vk-recruiter") === "true";
      setRecruiterMode(savedRecruiter);
      document.documentElement.setAttribute("data-recruiter", savedRecruiter ? "true" : "false");
    } catch {
      // Ignore storage access errors
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("vk-theme", next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const toggleRecruiterMode = useCallback(() => {
    setRecruiterMode((prev) => {
      const next = !prev;
      document.documentElement.setAttribute("data-recruiter", next ? "true" : "false");
      try {
        localStorage.setItem("vk-recruiter", next ? "true" : "false");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const openHireMe = useCallback((tab: "skills" | "resume" = "skills") => {
    setHireMeTab(tab);
    setHireMeOpen(true);
  }, []);

  const closeHireMe = useCallback(() => setHireMeOpen(false), []);
  const openClubModal = useCallback(() => setClubModalOpen(true), []);
  const closeClubModal = useCallback(() => setClubModalOpen(false), []);

  return (
    <PortfolioContext.Provider
      value={{
        theme,
        toggleTheme,
        recruiterMode,
        toggleRecruiterMode,
        reducedMotion,
        hireMeOpen,
        openHireMe,
        closeHireMe,
        hireMeTab,
        setHireMeTab,
        clubModalOpen,
        openClubModal,
        closeClubModal,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return ctx;
}
