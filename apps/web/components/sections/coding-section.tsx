import { codingProfiles } from "@portfolio/content";
import { ArrowUpRight, Braces, Code2, Github, Server } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const codingFocus = [
  {
    title: "Problem Solving",
    description: "Strong focus on logic building, backend workflows, and writing maintainable application code.",
    icon: Code2
  },
  {
    title: "Backend Depth",
    description: "Comfortable with APIs, authentication, MongoDB schema design, real-time services, and performance tuning.",
    icon: Server
  },
  {
    title: "Project-Driven Learning",
    description: "Most growth has come from building complete applications and shipping internship work with real use cases.",
    icon: Braces
  }
];

export function CodingSection() {
  return (
    <section id="coding" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Coding"
          title="A dedicated space for coding profiles and hands-on engineering work."
          description="This section highlights where my code lives, what I enjoy building, and the technical areas I’ve been strengthening through internships and real projects."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="rounded-[2rem] border border-border/60 bg-card/75 p-6">
            {codingProfiles.map((profile) => (
              <div key={profile.platform}>
                <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/70 px-3 py-1 text-xs uppercase tracking-[0.24em] text-muted">
                  <Github className="h-3.5 w-3.5" />
                  {profile.platform}
                </div>
                <h3 className="mt-5 font-display text-3xl text-text">{profile.handle}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{profile.summary}</p>

                <div className="mt-6 space-y-3">
                  {profile.highlights.map((item) => (
                    <div key={item} className="rounded-2xl border border-border/50 bg-surface/60 px-4 py-3 text-sm text-text">
                      {item}
                    </div>
                  ))}
                </div>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-text transition hover:text-accent"
                >
                  View coding profile
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-6">
          {codingFocus.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="rounded-[2rem] border border-border/60 bg-card/75 p-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-text">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
