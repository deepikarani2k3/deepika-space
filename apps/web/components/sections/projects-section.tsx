"use client";

import { projects } from "@portfolio/content";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { useMemo, useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const categories = ["All", "Product", "AI", "Infrastructure", "Design"] as const;

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");

  const filteredProjects = useMemo(() => {
    return activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Selected Work"
          title="Built to feel sharp, ship fast, and stay maintainable."
          description="A mix of product surfaces, platform tooling, and AI-enabled experiences with an emphasis on usability and engineering quality."
          actions={
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                      isActive
                        ? "bg-text text-bg"
                        : "border border-border/60 bg-surface/70 text-muted hover:border-accent/60 hover:text-text"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          }
        />
      </Reveal>

      <motion.div layout className="mt-12 grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-[2rem] border border-border/60 bg-card/75 p-6"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent2/10 opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="inline-flex rounded-full border border-border/60 bg-surface/70 px-3 py-1 text-xs uppercase tracking-[0.24em] text-muted">
                  {project.category}
                </div>
                <h3 className="mt-5 font-display text-2xl text-text">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{project.description}</p>
                <p className="mt-4 rounded-2xl border border-border/50 bg-surface/70 p-4 text-sm text-text">
                  {project.spotlight}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full border border-border/50 px-3 py-1 text-xs text-muted">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-text transition hover:text-accent"
                  >
                    Live demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-text"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
