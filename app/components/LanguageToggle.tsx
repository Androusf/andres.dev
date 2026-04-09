"use client";
import { useLanguage } from "../context/LanguageContext";

export default function LanguageToggle() {
  const { lang, toggle } = useLanguage();

  return (
    <button
      onClick={toggle}
      aria-label="Toggle language"
      className="flex items-center gap-0 font-mono text-[10px] tracking-widest uppercase select-none"
      style={{ fontFamily: "var(--font-pixel)", cursor: "none" }}
    >
      <span
        className="px-2 py-1 border border-zinc-700 transition-colors duration-150"
        style={{
          color: lang === "en" ? "#a855f7" : "#52525b",
          borderColor: lang === "en" ? "#a855f7" : "#3f3f46",
          textShadow: lang === "en" ? "0 0 8px #a855f7" : "none",
        }}
      >
        EN
      </span>
      <span
        className="px-2 py-1 border-y border-r border-zinc-700 transition-colors duration-150"
        style={{
          color: lang === "es" ? "#a855f7" : "#52525b",
          borderColor: lang === "es" ? "#a855f7" : "#3f3f46",
          textShadow: lang === "es" ? "0 0 8px #a855f7" : "none",
        }}
      >
        ES
      </span>
    </button>
  );
}
