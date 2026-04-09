"use client";
import { useEffect, useRef } from "react";

interface XPBarProps {
  level: number;
  xp: number;   // 0–99
  maxXP?: number;
}

export default function XPBar({ level, xp, maxXP = 100 }: XPBarProps) {
  const prevLevel = useRef(level);
  const barRef = useRef<HTMLDivElement>(null);

  // Level-up flash
  useEffect(() => {
    if (level > prevLevel.current && barRef.current) {
      barRef.current.animate(
        [
          { boxShadow: "0 0 0px transparent",   borderColor: "rgba(113,63,18,0.6)" },
          { boxShadow: "0 0 30px #facc15, 0 0 60px #facc1577", borderColor: "#facc15" },
          { boxShadow: "0 0 8px #facc1533",      borderColor: "rgba(113,63,18,0.6)" },
        ],
        { duration: 700, easing: "steps(7)", fill: "none" }
      );
      prevLevel.current = level;
    }
  }, [level]);

  const pct = Math.min(Math.round((xp / maxXP) * 100), 100);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span
          className="text-zinc-500 tracking-widest uppercase"
          style={{ fontFamily: "var(--font-pixel)", fontSize: "0.42rem" }}
        >
          LVL <span className="text-purple-400">{level}</span>
        </span>
        <span
          className="text-zinc-600"
          style={{ fontFamily: "var(--font-pixel)", fontSize: "0.42rem" }}
        >
          {xp} / {maxXP} XP
        </span>
      </div>
      <div
        ref={barRef}
        className="w-full h-3 bg-zinc-900 border-2 border-zinc-700 overflow-hidden"
        style={{ imageRendering: "pixelated" }}
      >
        <div
          className="h-full relative overflow-hidden"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, #7c3aed, #06b6d4)",
            transition: "width 0.3s steps(10)",
            boxShadow: "0 0 8px #a855f766",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(0,0,0,0.25) 3px, rgba(0,0,0,0.25) 4px)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
