import ScrollReveal from "../ScrollReveal";
import PixelHeart from "../PixelHeart";
import { skills } from "../../data/portfolio";
import { useLanguage } from "../../context/LanguageContext";

export default function SkillsSection() {
  const { tr } = useLanguage();
  return (
    <ScrollReveal delay={100}>
      <section className="space-y-5">
        <h2 className="section-label">
          <span className="accent-purple glow-purple">◆</span> {tr.skills}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {skills.map(({ name, level }) => (
            <div key={name} className="tag-game flex items-center justify-between px-3 py-2">
              <span>{name}</span>
              <span className="flex items-center gap-1 ml-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <PixelHeart key={i} filled={i < level} />
                ))}
              </span>
            </div>
          ))}
        </div>
      </section>
    </ScrollReveal>
  );
}
