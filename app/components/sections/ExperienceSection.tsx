import ScrollReveal from "../ScrollReveal";
import { companies } from "../../data/portfolio";
import { useLanguage } from "../../context/LanguageContext";

interface ExperienceSectionProps {
  onEnter?: () => void;
}

export default function ExperienceSection({ onEnter }: ExperienceSectionProps) {
  const { tr, lang } = useLanguage();
  return (
    <ScrollReveal delay={100}>
      <section className="space-y-6" onMouseEnter={onEnter}>
        <h2 className="section-label">
          <span className="accent-purple glow-purple">◆</span> {tr.experience}
        </h2>

        <div className="relative">
          {/* vertical timeline line */}
          <div
            className="absolute left-[7px] top-2 bottom-2 w-px"
            style={{ background: "linear-gradient(to bottom, #a855f7, #06b6d4)" }}
          />

          <div className="space-y-8">
            {companies.map((company, i) => (
              <div key={company.title} className="flex gap-5">
                {/* pixel node */}
                <div className="relative z-10 shrink-0 mt-1">
                  <div
                    className="w-3.5 h-3.5 border-2"
                    style={{
                      borderColor: i === 0 ? "#a855f7" : "#3f3f46",
                      backgroundColor: i === 0 ? "#a855f714" : "#0d0d14",
                      boxShadow: i === 0 ? "0 0 8px #a855f7" : "none",
                    }}
                  />
                </div>

                {/* content */}
                <div className="flex-1 pb-2">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <a
                        href={company.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-white tracking-wide hover:text-purple-400 transition-colors"
                      >
                        {company.title} ↗
                      </a>
                      <p
                        className="text-[9px] text-zinc-600 mt-0.5 tracking-widest"
                        style={{ fontFamily: "var(--font-pixel)" }}
                      >
                        {company.period}
                      </p>
                    </div>
                    <span className={company.status === "LIVE" ? "badge-live" : "badge-wip"}>
                      ● {company.status}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-500 leading-relaxed">
                    {lang === "es" ? company.description_es : company.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {company.tech.map((t) => (
                      <span key={t} className="tag-game text-[10px] px-2 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
