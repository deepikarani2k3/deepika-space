import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  actions
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  actions?: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-5", align === "center" && "items-center text-center")}>
      <div className="inline-flex w-fit items-center rounded-full border border-border/60 bg-surface/70 px-3 py-1 text-xs uppercase tracking-[0.24em] text-muted">
        {eyebrow}
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-3xl tracking-tight text-text sm:text-4xl">{title}</h2>
        <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base">{description}</p>
      </div>
      {actions}
    </div>
  );
}
