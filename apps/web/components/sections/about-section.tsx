import { aboutTimeline, siteConfig } from "@portfolio/content";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Design-led engineering with strong product instincts."
            description={siteConfig.shortBio}
          />
        </Reveal>
        <div className="space-y-5">
          {aboutTimeline.map((item, index) => (
            <Reveal key={item.year} delay={index * 0.08}>
              <div className="relative rounded-[1.75rem] border border-border/60 bg-card/70 p-6">
                <div className="absolute left-0 top-8 h-px w-14 bg-gradient-to-r from-accent to-transparent animate-pulseLine" />
                <div className="text-sm uppercase tracking-[0.24em] text-accent">{item.year}</div>
                <h3 className="mt-3 font-display text-2xl text-text">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.subtitle}</p>
                <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
