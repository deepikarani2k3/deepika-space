"use client";

import { navigation, siteConfig } from "@portfolio/content";
import { motion } from "framer-motion";
import { Command, Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

export function Header({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="sticky top-0 z-40 mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-full border border-border/60 bg-surface/75 px-4 py-3 shadow-glow backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="font-display text-sm uppercase tracking-[0.3em] text-text">
            {siteConfig.name}
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-muted transition hover:text-text">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden items-center gap-2 rounded-full border border-border/70 bg-card/70 px-3 py-2 text-xs text-muted transition hover:border-accent/60 hover:text-text sm:inline-flex"
            >
              <Command className="h-3.5 w-3.5" />
              Jump to section
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/70 text-text md:hidden"
              aria-label="Toggle menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className={cn("overflow-hidden md:hidden", menuOpen ? "mt-4 max-h-96" : "max-h-0")}>
          <div className="flex flex-col gap-3 border-t border-border/50 pt-4">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-muted transition hover:text-text"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPalette();
              }}
              className="flex items-center gap-2 text-left text-sm text-muted transition hover:text-text"
            >
              <Command className="h-4 w-4" />
              Open command palette
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
