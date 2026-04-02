import { experienceTimeline } from "@portfolio/content";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Experience"
          title="A journey through product engineering, systems thinking, and AI delivery."
          description="The throughline has stayed consistent: simplify complex problems, raise quality bars, and make ambitious ideas feel intuitive."
        />
      </Reveal>

      <div className="mt-12 space-y-6">
        {experienceTimeline.map((item, index) => (
          <Reveal key={item.year} delay={index * 0.08}>
            <div className="grid gap-5 rounded-[2rem] border border-border/60 bg-card/75 p-6 lg:grid-cols-[220px_1fr] lg:items-start">
              <div className="text-sm uppercase tracking-[0.24em] text-accent">{item.year}</div>
              <div>
                <h3 className="font-display text-2xl text-text">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.subtitle}</p>
                <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
