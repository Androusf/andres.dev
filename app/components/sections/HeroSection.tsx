import Image from "next/image";
import OnlineTimer from "../OnlineTimer";
import Typewriter from "../Typewriter";
import XPBar from "../XPBar";
import { links } from "../../data/portfolio";
import { useLanguage } from "../../context/LanguageContext";

interface HeroSectionProps {
  level: number;
  xp: number;
}

export default function HeroSection({ level, xp }: HeroSectionProps) {
  const { tr, lang } = useLanguage();
  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">
            {tr.playerOnline}
          </span>
        </div>
        <OnlineTimer />
      </div>

      <div className="flex items-end gap-6">
        {/* avatar */}
        <div
          className="shrink-0 w-24 h-24 border-2 border-zinc-700 overflow-hidden"
          style={{
            imageRendering: "pixelated",
            boxShadow: "0 0 16px #a855f740, 4px 4px 0 #3f3f46",
          }}
        >
          <Image
            src="/avatar.png"
            alt="Andres avatar"
            width={96}
            height={96}
            style={{ imageRendering: "pixelated", objectFit: "cover", objectPosition: "top" }}
            priority
          />
        </div>

        <div className="space-y-3">
          <h1
            className="text-5xl font-black tracking-tighter leading-none title-gradient glitch-text"
            style={{ fontFamily: "var(--font-pixel)" }}
          >
            ANDRES
          </h1>
          <p
            className="text-[0.6rem] tracking-[0.2em] accent-cyan uppercase"
            style={{ fontFamily: "var(--font-pixel)" }}
          >
            <Typewriter key={lang} text={tr.subtitle} speed={80} delay={400} />
          </p>
        </div>
      </div>

      <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
        {tr.heroDescription}
      </p>

      <XPBar level={level} xp={xp} />

      <div className="flex flex-wrap gap-3">
        {links.map(({ label, href, external }) => (
          <a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="btn-game"
          >
            {label} ↗
          </a>
        ))}
      </div>
    </section>
  );
}
