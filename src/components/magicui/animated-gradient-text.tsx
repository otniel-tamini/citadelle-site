"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Animated Gradient Text
 * Un texte avec un dégradé or animé (usage : "bien gardées" dans le H1 Hero).
 */
export function AnimatedGradientText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.span
      className={cn(
        "relative inline-block bg-gradient-to-r from-accent via-accent-gradient to-accent bg-clip-text text-transparent animate-gradient-x",
        className,
      )}
    >
      {children}
    </motion.span>
  );
}
