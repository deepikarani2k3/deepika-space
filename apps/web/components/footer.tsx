import { siteConfig } from "@portfolio/content";

export function Footer() {
  return (
    <footer className="border-t border-border/60 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Designed and built with Next.js, Framer Motion, Three.js, NestJS, and OpenAI.</p>
        <div className="flex gap-4">
          <a href={siteConfig.socialLinks.github} target="_blank" rel="noreferrer" className="transition hover:text-text">
            GitHub
          </a>
          <a href={siteConfig.socialLinks.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-text">
            LinkedIn
          </a>
          <a href={`mailto:${siteConfig.email}`} className="transition hover:text-text">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
