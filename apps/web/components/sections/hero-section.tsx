"use client";

import { heroHighlights, siteConfig } from "@portfolio/content";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { HeroCanvas } from "@/components/hero-canvas";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function HeroSection() {
  const [activeHighlight, setActiveHighlight] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHighlight((value) => (value + 1) % heroHighlights.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden px-4 pt-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-20 bg-mesh-light dark:bg-mesh-dark" />
      <div className="absolute inset-0 -z-10 opacity-80 dark:opacity-100">
        <HeroCanvas />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent,rgba(2,6,23,0.72)_62%)] dark:bg-[radial-gradient(circle_at_center,transparent,rgba(2,6,23,0.8)_62%)]" />

      <div className="mx-auto flex min-h-[88vh] max-w-7xl items-center">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/60 px-4 py-2 text-xs uppercase tracking-[0.24em] text-muted backdrop-blur-lg"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Open to internships and entry-level opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-display text-5xl tracking-tight text-text sm:text-6xl lg:text-7xl"
            >
              {siteConfig.name}
              <span className="mt-4 block text-balance bg-gradient-to-r from-text via-accent to-accent2 bg-clip-text text-transparent">
                {siteConfig.role}
              </span>
            </motion.h1>

            <div className="mt-8 h-12 overflow-hidden text-lg text-muted sm:text-2xl">
              <AnimatePresence mode="wait">
                <motion.p
                  key={heroHighlights[activeHighlight]}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35 }}
                  className="font-medium"
                >
                  {heroHighlights[activeHighlight]}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg"
            >
              {siteConfig.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <MagneticButton
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-text px-6 py-3 text-sm font-medium text-bg transition hover:opacity-90"
              >
                Explore projects
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-border/70 bg-surface/70 px-6 py-3 text-sm font-medium text-text backdrop-blur-lg transition hover:border-accent/60 hover:text-accent"
              >
                Let&apos;s build together
              </MagneticButton>
              <MagneticButton
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border/70 bg-surface/70 px-6 py-3 text-sm font-medium text-text backdrop-blur-lg transition hover:border-accent/60 hover:text-accent"
              >
                View Resume
                <Download className="h-4 w-4" />
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="flex items-end justify-center"
          >
            <div className="grid w-full max-w-xl gap-4 rounded-[2rem] border border-border/60 bg-surface/45 p-4 shadow-glow backdrop-blur-xl sm:grid-cols-3">
              {[
                { label: "Experience level", value: "Internship" },
                { label: "Primary focus", value: "Full-Stack" },
                { label: "Current goal", value: "Grow fast" }
              ].map((item, index) => (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-border/50 bg-card/65 p-5"
                  style={{ animationDelay: `${index * 0.12}s` }}
                >
                  <div className="font-display text-3xl text-text">{item.value}</div>
                  <div className="mt-2 text-sm text-muted">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
