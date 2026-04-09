"use client";
import { useEffect } from "react";

import PixelParticles from "./components/PixelParticles";
import PixelCursor from "./components/PixelCursor";
import KonamiCode from "./components/KonamiCode";
import AchievementToast, { useAchievements } from "./components/AchievementToast";
import LanguageToggle from "./components/LanguageToggle";

import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import SkillsSection from "./components/sections/SkillsSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ContactSection from "./components/sections/ContactSection";
import PageFooter from "./components/PageFooter";

import { useXP } from "./hooks/useXP";
import { LanguageProvider } from "./context/LanguageContext";

function Portfolio() {
  const { level, xp, onAchievementUnlocked } = useXP();
  const { queue, unlock } = useAchievements(onAchievementUnlocked);

  useEffect(() => {
    const t1 = setTimeout(() => unlock("welcome"), 1200);
    const t2 = setTimeout(() => unlock("lurker"),  8000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <PixelParticles />
      <PixelCursor />
      <KonamiCode />
      <AchievementToast queue={queue} />

      <div className="fixed top-4 right-4 z-50">
        <LanguageToggle />
      </div>

      <main
        className="relative max-w-2xl mx-auto px-6 py-24 space-y-20"
        style={{ zIndex: 2, cursor: "none" }}
      >
        <HeroSection level={level} xp={xp} />
        <hr className="divider-game" />
        <AboutSection />
        <hr className="divider-game" />
        <SkillsSection />
        <hr className="divider-game" />
        <ExperienceSection onEnter={() => unlock("recruiter")} />
        <hr className="divider-game" />
        <ProjectsSection />
        <hr className="divider-game" />
        <ContactSection />
        <PageFooter />
      </main>
    </>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <Portfolio />
    </LanguageProvider>
  );
}
