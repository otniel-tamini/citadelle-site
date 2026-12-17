"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Animated Shiny Text
 * Un effet de brillance qui défile sur le texte (usage : badge au-dessus du titre Hero).
 */
export function AnimatedShinyText({
  children,
  className,
  speed = 3000,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}) {
  return (
    <span
      className={cn(
        "relative inline-block text-text uppercase tracking-wider text-xs font-semibold",
        className,
      )}
    >
      <span className="relative overflow-hidden">
        {/* Texte principal */}
        <span className="relative z-10">{children}</span>
        {/* Bande brillante qui défile */}
        <motion.div
          className="absolute inset-0 -translate-x-full w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent shiny-beam"
          style={{ "--shiny-duration": `${speed / 1000}s` } as React.CSSProperties}
        />
      </span>
    </span>
  );
}
