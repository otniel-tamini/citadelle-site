"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Word Rotate
 * Fait tourner une liste de mots à un emplacement fixe avec un effet de fondu.
 * Usage Hero : "Sauvegardées / Chiffrées / Surveillées / Sous votre contrôle".
 */
interface WordRotateProps {
  words: string[];
  prefix?: React.ReactNode; // texte fixe avant le mot tournant (ex: "Sécurisées")
  className?: string;
  duration?: number; // durée par mot en ms
}

export function WordRotate({
  words,
  prefix,
  className,
  duration = 2500,
}: WordRotateProps) {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, duration);
    return () => clearInterval(timer);
  }, [duration, words.length]);

  const word = words[index];

  return (
    <span
      className={cn("relative inline-flex items-center", className)}
    >
      {prefix && (
        <span className="mr-2 text-text-muted">{prefix}</span>
      )}
      <motion.span
        className="font-bold text-accent"
        key={word}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {word}
      </motion.span>
    </span>
  );
}
