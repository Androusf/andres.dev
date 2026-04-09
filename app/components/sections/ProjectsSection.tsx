import ScrollReveal from "../ScrollReveal";
import { projects } from "../../data/portfolio";
import { useLanguage } from "../../context/LanguageContext";

interface ProjectsSectionProps {
  onEnter?: () => void;
}

export default function ProjectsSection({ onEnter }: ProjectsSectionProps) {
  const { tr, lang } = useLanguage();
  return (
    <ScrollReveal delay={100}>
      <section className="space-y-5" onMouseEnter={onEnter}>
        <h2 className="section-label">
          <span className="accent-purple glow-purple">◆</span> {tr.projects}
        </h2>

        <div className="grid gap-4">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-game block p-5 rounded-sm group"
            >
              {/* top bar */}
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-cyan-400" style={{ boxShadow: "0 0 6px #06b6d4" }} />
                <span
                  className="text-[9px] tracking-widest text-zinc-600 uppercase"
                  style={{ fontFamily: "var(--font-pixel)" }}
                >
                  {project.period}
                </span>
                <span className="ml-auto">
                  <span className={project.status === "LIVE" ? "badge-live" : "badge-wip"}>
                    ● {project.status}
                  </span>
                </span>
              </div>

              <h3 className="font-bold text-white tracking-wide text-lg group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>

              <p className="mt-2 text-xs text-zinc-500 leading-relaxed">
                {lang === "es" ? project.description_es : project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="tag-game text-[10px] px-2 py-0.5">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>
    </ScrollReveal>
  );
}
