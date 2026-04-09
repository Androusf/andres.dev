"use client";
import { useEffect, useState } from "react";

const KONAMI = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
  "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight",
  "b","a",
];

export default function KonamiCode() {
  const [, setProgress] = useState(0);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      setProgress((prev) => {
        if (e.key === KONAMI[prev]) {
          const next = prev + 1;
          if (next === KONAMI.length) {
            setActivated(true);
            setTimeout(() => setActivated(false), 4000);
            return 0;
          }
          return next;
        }
        return e.key === KONAMI[0] ? 1 : 0;
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!activated) return null;

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center"
      style={{ zIndex: 10000, background: "rgba(0,0,0,0.85)", fontFamily: "var(--font-pixel)" }}
    >
      {/* Rainbow flash background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #a855f7, #06b6d4, #ec4899, #a855f7)",
          backgroundSize: "400% 400%",
          animation: "rgb-shift 0.5s ease infinite",
          opacity: 0.15,
        }}
      />
      <div className="relative text-center space-y-6 px-8">
        <p className="text-yellow-400 text-[0.55rem] tracking-[0.3em] uppercase animate-pulse">
          ★ Achievement Unlocked ★
        </p>
        <p
          className="text-white leading-tight"
          style={{ fontSize: "1.4rem", textShadow: "0 0 20px #a855f7, 0 0 40px #06b6d4" }}
        >
          CHEAT CODE
          <br />
          ACTIVATED
        </p>
        <p className="text-[0.45rem] text-zinc-400 tracking-widest uppercase">
          ↑↑↓↓←→←→BA
        </p>
        <p className="text-[0.5rem] text-cyan-400 mt-4 tracking-wide">
          +9999 XP &nbsp;·&nbsp; GOD MODE &nbsp;·&nbsp; INFINITE LIVES
        </p>
      </div>
    </div>
  );
}
