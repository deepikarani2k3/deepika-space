"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { CommandPalette } from "@/components/command-palette";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CodingSection } from "@/components/sections/coding-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { TerminalSection } from "@/components/sections/terminal-section";

export default function HomePage() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.2
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-accent via-accent2 to-text" />
      <div className="relative overflow-hidden">
        <motion.div
          aria-hidden
          style={{ y }}
          className="pointer-events-none absolute inset-0 -z-30 bg-[radial-gradient(circle_at_top,_rgba(114,102,255,0.12),_transparent_36%),radial-gradient(circle_at_20%_40%,_rgba(57,197,187,0.12),_transparent_30%),radial-gradient(circle_at_80%_60%,_rgba(244,154,98,0.08),_transparent_28%)]"
        />
        <Header onOpenPalette={() => setPaletteOpen(true)} />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <CodingSection />
          <ProjectsSection />
          <ExperienceSection />
          <TerminalSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
