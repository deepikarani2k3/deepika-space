"use client";

import { skillGroups } from "@portfolio/content";
import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Capabilities"
          title="A balanced stack across interface craft, backend systems, and AI."
          description="Every layer is designed to feel cohesive: premium UI, sensible architecture, and integrations that are useful in practice."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {skillGroups.map((group, groupIndex) => (
          <Reveal key={group.title} delay={groupIndex * 0.1}>
            <div className="rounded-[2rem] border border-border/60 bg-card/70 p-6">
              <div className="mb-6">
                <h3 className="font-display text-2xl text-text">{group.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{group.description}</p>
              </div>
              <div className="space-y-4">
                {group.items.map((item, itemIndex) => (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between text-sm text-text">
                      <span>{item.name}</span>
                      <span className="text-muted">{item.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-surface/90">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: groupIndex * 0.08 + itemIndex * 0.05,
                          ease: [0.22, 1, 0.36, 1]
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-accent via-accent2 to-text"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
