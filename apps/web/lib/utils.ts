import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatShortcutLabel(label: string) {
  return typeof window !== "undefined" && navigator.platform.includes("Mac") ? label.replace("Ctrl", "Cmd") : label;
}
