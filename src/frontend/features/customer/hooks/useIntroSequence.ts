"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type IntroPhase =
  | "idle"
  | "dark"
  | "glow"
  | "reveal"
  | "scan"
  | "success"
  | "exit"
  | "done";

const INTRO_SESSION_KEY = "golden-fork-intro-seen";

export function useIntroSequence() {
  const [phase, setPhase] = useState<IntroPhase>("idle");
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const markSeen = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, []);

  const skipIntro = useCallback(() => {
    clearAllTimers();
    markSeen();
    setPhase("exit");
    const exitTimer = window.setTimeout(() => {
      setPhase("done");
    }, 240);
    timersRef.current.push(exitTimer);
  }, [clearAllTimers, markSeen]);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (alreadySeen || prefersReducedMotion) {
      const immediateTimer = window.setTimeout(() => {
        markSeen();
        setPhase("done");
      }, 0);
      return () => window.clearTimeout(immediateTimer);
    }

    timersRef.current = [
      window.setTimeout(() => setPhase("dark"), 0),
      window.setTimeout(() => setPhase("glow"), 120),
      window.setTimeout(() => setPhase("reveal"), 360),
      window.setTimeout(() => setPhase("scan"), 780),
      window.setTimeout(() => setPhase("success"), 1900),
      window.setTimeout(() => {
        markSeen();
        setPhase("exit");
      }, 2350),
      window.setTimeout(() => setPhase("done"), 2800),
    ];

    return () => {
      clearAllTimers();
    };
  }, [clearAllTimers, markSeen]);

  return {
    phase,
    isVisible: phase !== "idle" && phase !== "done",
    skipIntro,
  };
}
