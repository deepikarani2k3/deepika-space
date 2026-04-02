"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

export function MagneticButton({ href, children, className, ...props }: Props) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 160, damping: 14 });
  const y = useSpring(mouseY, { stiffness: 160, damping: 14 });

  return (
    <motion.div
      style={{ x, y }}
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        mouseX.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
        mouseY.set((event.clientY - bounds.top - bounds.height / 2) * 0.12);
      }}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      <Link
        href={href}
        className={className}
        {...props}
      >
        {children}
      </Link>
    </motion.div>
  );
}
