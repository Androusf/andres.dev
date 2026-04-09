"use client";
import { useLanguage } from "../context/LanguageContext";

export default function PageFooter() {
  const { tr } = useLanguage();
  return (
    <footer className="pt-6 flex items-center justify-between">
      <p className="font-mono text-[10px] text-zinc-700 tracking-widest uppercase">
        © {new Date().getFullYear()} Andres
      </p>
      <p className="font-mono text-[10px] text-zinc-700 tracking-widest uppercase">
        {tr.footerSystems} <span className="text-green-500">{tr.footerOperational}</span>
      </p>
    </footer>
  );
}
