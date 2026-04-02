"use client";

import { terminalCommands } from "@portfolio/content";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function TerminalSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCommand = useMemo(() => terminalCommands[activeIndex], [activeIndex]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Playground"
            title="A terminal-style section with a bit of personality."
            description="Choose a command to reveal a quick signal about how this developer thinks, works, and builds."
          />
        </Reveal>

        <Reveal delay={0.12}>
          <div className="overflow-hidden rounded-[2rem] border border-border/60 bg-[#050816] shadow-glow">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs uppercase tracking-[0.24em] text-slate-400">interactive console</span>
            </div>
            <div className="grid gap-0 md:grid-cols-[220px_1fr]">
              <div className="border-r border-white/10 bg-white/5 p-4">
                {terminalCommands.map((item, index) => (
                  <button
                    key={item.command}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`mb-2 w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                      activeIndex === index ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.command}
                  </button>
                ))}
              </div>
              <div className="p-6 font-mono text-sm leading-7 text-emerald-300">
                <div className="text-slate-500">$ {activeCommand.command}</div>
                <motion.pre
                  key={activeCommand.command}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 whitespace-pre-wrap text-emerald-300"
                >
                  {activeCommand.output}
                </motion.pre>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
