import ScrollReveal from "../ScrollReveal";
import { useLanguage } from "../../context/LanguageContext";

export default function AboutSection() {
  const { tr } = useLanguage();
  return (
    <ScrollReveal>
      <section className="space-y-5">
        <h2 className="section-label">
          <span className="accent-purple glow-purple">◆</span> {tr.about}
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed">
          {tr.aboutText}
        </p>
      </section>
    </ScrollReveal>
  );
}
