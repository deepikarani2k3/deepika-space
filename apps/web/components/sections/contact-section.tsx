"use client";

import { siteConfig } from "@portfolio/content";
import { FormEvent, useState } from "react";

import { apiBaseUrl } from "@/lib/config";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChatbotSection } from "@/components/sections/chatbot-section";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  message: ""
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");

    try {
      const response = await fetch(`${apiBaseUrl}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message ?? "Unable to submit the form.");
      }

      setStatus("Message received. Expect a thoughtful reply soon.");
      setForm(initialState);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Bring an ambitious product idea, a hard engineering problem, or both."
            description={`If you want someone who cares equally about product sharpness and implementation quality, let’s talk. You can email ${siteConfig.email} or call ${siteConfig.phone}.`}
          />
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted">
            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-full border border-border/60 bg-surface/70 px-4 py-2 transition hover:border-accent/60 hover:text-text"
            >
              {siteConfig.email}
            </a>
            <a
              href="tel:+916205695787"
              className="rounded-full border border-border/60 bg-surface/70 px-4 py-2 transition hover:border-accent/60 hover:text-text"
            >
              {siteConfig.phone}
            </a>
          </div>
          <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-[2rem] border border-border/60 bg-card/75 p-6">
            <label className="block text-sm text-muted">
              Name
              <input
                required
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                className="mt-2 h-12 w-full rounded-2xl border border-border/60 bg-surface/70 px-4 text-text outline-none transition focus:border-accent/60"
                placeholder="Your name"
              />
            </label>
            <label className="block text-sm text-muted">
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                className="mt-2 h-12 w-full rounded-2xl border border-border/60 bg-surface/70 px-4 text-text outline-none transition focus:border-accent/60"
                placeholder="you@company.com"
              />
            </label>
            <label className="block text-sm text-muted">
              Message
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                className="mt-2 w-full rounded-[1.5rem] border border-border/60 bg-surface/70 px-4 py-4 text-text outline-none transition focus:border-accent/60"
                placeholder="Tell me what you're building and what kind of help you need."
              />
            </label>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-muted">{status || "Replies are handled through the NestJS backend API."}</p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-12 items-center justify-center rounded-full bg-text px-5 text-sm font-medium text-bg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Sending..." : "Send message"}
              </button>
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.12}>
          <ChatbotSection />
        </Reveal>
      </div>
    </section>
  );
}
