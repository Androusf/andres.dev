"use client";
import { useState } from "react";

interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: string;
}

const QUEUE: Achievement[] = [
  { id: "welcome",  title: "First Contact",    desc: "You discovered the portfolio",  icon: "★" },
  { id: "lurker",   title: "Lurker Mode",       desc: "Reading about the developer",   icon: "👾" },
  { id: "recruiter",title: "Talent Scout",      desc: "Checking out the projects",     icon: "🎯" },
];

export function useAchievements(onUnlock?: () => void) {
  const [queue, setQueue] = useState<Achievement[]>([]);

  const unlock = (id: string) => {
    const seen = new Set(JSON.parse(sessionStorage.getItem("achievements") ?? "[]") as string[]);
    if (seen.has(id)) return;

    const a = QUEUE.find((x) => x.id === id);
    if (!a) return;

    seen.add(id);
    sessionStorage.setItem("achievements", JSON.stringify([...seen]));

    setQueue((q) => [...q, a]);
    setTimeout(() => setQueue((q) => q.filter((x) => x.id !== id)), 4000);

    onUnlock?.();
  };

  return { queue, unlock };
}

export default function AchievementToast({ queue }: { queue: Achievement[] }) {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3" style={{ zIndex: 9998 }}>
      {queue.map((a, i) => (
        <div
          key={a.id}
          style={{
            fontFamily: "var(--font-pixel)",
            animation: "achieveIn 0.3s steps(4) forwards",
            animationDelay: `${i * 100}ms`,
            opacity: 0,
          }}
          className="flex items-center gap-3 bg-zinc-900 border-2 border-yellow-500 px-4 py-3 shadow-[0_0_20px_rgba(234,179,8,0.3)]"
        >
          <span className="text-2xl leading-none">{a.icon}</span>
          <div>
            <p className="text-[0.45rem] text-yellow-400 tracking-widest uppercase mb-1">
              Achievement Unlocked
            </p>
            <p className="text-[0.55rem] text-white tracking-wide">{a.title}</p>
            <p className="text-[0.42rem] text-zinc-500 mt-0.5">{a.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
