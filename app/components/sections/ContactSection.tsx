import ScrollReveal from "../ScrollReveal";
import { useLanguage } from "../../context/LanguageContext";

export default function ContactSection() {
  const { tr } = useLanguage();
  return (
    <ScrollReveal delay={100}>
      <section className="space-y-5">
        <h2 className="section-label">
          <span className="accent-purple glow-purple">◆</span> {tr.contact}
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed">
          {tr.contactText}{" "}
          <a
            href="mailto:andresfrw@hotmail.com"
            className="accent-cyan glow-cyan underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            {tr.contactCta}
          </a>
        </p>
      </section>
    </ScrollReveal>
  );
}
