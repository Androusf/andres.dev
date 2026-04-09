"use client";
import { startTransition, useCallback, useEffect, useRef, useState } from "react";

const XP_PER_ACHIEVEMENT = 15;
const XP_PER_SCROLL = 60;     // max from scrolling all the way down
const XP_TO_LEVEL_UP = 100;
const STORAGE_KEY = "xp_state";

interface XPState { level: number; xp: number }

export function useXP() {
  const [state, setState] = useState<XPState>({ level: 1, xp: 0 });
  const scrollGained = useRef(0);

  // Load persisted state after hydration (avoid SSR mismatch)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) startTransition(() => setState(JSON.parse(saved)));
    } catch {}
  }, []);

  const addXP = useCallback((amount: number) => {
    setState((prev) => {
      const total = prev.xp + amount;
      const next: XPState = total >= XP_TO_LEVEL_UP
        ? { level: prev.level + 1, xp: total - XP_TO_LEVEL_UP }
        : { ...prev, xp: total };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const onAchievementUnlocked = useCallback(() => {
    addXP(XP_PER_ACHIEVEMENT);
  }, [addXP]);

  // Track scroll XP
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const gained = Math.round((window.scrollY / maxScroll) * XP_PER_SCROLL);
      const delta = gained - scrollGained.current;
      if (delta > 0) { scrollGained.current = gained; addXP(delta); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [addXP]);

  return { level: state.level, xp: state.xp, onAchievementUnlocked };
}
