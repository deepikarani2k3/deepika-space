"use client";

import { navigation, siteConfig } from "@portfolio/content";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Command } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { formatShortcutLabel } from "@/lib/utils";

const actions = [
  ...navigation.map((item) => ({
    label: item.label,
    description: `Jump to ${item.label.toLowerCase()}`,
    run: () => document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth", block: "start" })
  })),
  {
    label: "Open GitHub",
    description: "View open-source work",
    run: () => window.open(siteConfig.socialLinks.github, "_blank", "noopener,noreferrer")
  },
  {
    label: "Contact",
    description: "Jump to contact form",
    run: () => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }
];

export function CommandPalette({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) {
          onClose();
        }
      }

      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
    }
  }, [open]);

  const filtered = useMemo(() => {
    return actions.filter((action) =>
      `${action.label} ${action.description}`.toLowerCase().includes(query.trim().toLowerCase())
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-24 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl rounded-3xl border border-border/70 bg-surface/95 p-4 shadow-glow"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card/70 px-4 py-3">
              <Command className="h-4 w-4 text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={`Search actions (${formatShortcutLabel("Ctrl")} + K)`}
                className="w-full bg-transparent text-sm text-text outline-none placeholder:text-muted"
              />
            </div>
            <div className="mt-4 space-y-2">
              {filtered.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => {
                    action.run();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-2xl border border-transparent bg-card/55 px-4 py-3 text-left transition hover:border-border/70 hover:bg-card/90"
                >
                  <div>
                    <div className="text-sm text-text">{action.label}</div>
                    <div className="text-xs text-muted">{action.description}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted" />
                </button>
              ))}
              {filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border/60 px-4 py-8 text-center text-sm text-muted">
                  No matching action.
                </div>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
