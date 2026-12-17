"use client";

import * as React from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Text Reveal
 * Révèle progressivement un texte avec un effet de balayage lumineux.
 * Usage : phrase d'accroche "Chaque mois, vous payez des licences..."
 */
interface TextRevealProps {
  children: string | React.ReactNode;
  className?: string;
  delay?: number;
}

export function TextReveal({
  children,
  className,
  delay = 0,
}: TextRevealProps) {
  const text = typeof children === "string" ? children : String(children);
  const words = text.split(" ");

  return (
    <span
      className={cn("inline-block text-text", className)}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="mr-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            ease: "easeOut",
            delay: delay + i * 0.08,
          }}
        >
          {word}{i < words.length - 1 && " "}
        </motion.span>
      ))}
    </span>
  );
}
