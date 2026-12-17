"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Marquee
 * Défilement horizontal continu d'une liste d'éléments.
 * Usage : bandeau de technologies (deux lignes, sens inverse).
 */
interface MarqueeProps {
  items: React.ReactNode[];
  className?: string;
  direction?: "left" | "right";
  speed?: number; // secondes pour un tour complet
}

export function Marquee({
  items,
  className,
  direction = "left",
  speed = 25,
}: MarqueeProps) {
  const count = items.length;
  if (count === 0) return null;

  // On duplique les items pour un défilement sans rupture.
  // Chaque item reçoit une clé unique : index pour la première passe,
  // index + count pour la seconde passe (évite les clés dupliquées React).
  const doubled = items.map((item, i) => (
    <React.Fragment key={`marquee-${i}`}>{item}</React.Fragment>
  ));
  const repeated = items.map((item, i) => (
    <React.Fragment key={`marquee-${i + count}`}>{item}</React.Fragment>
  ));

  const from = direction === "left" ? "0%" : "-50%";
  const to = direction === "left" ? "-50%" : "0%";

  return (
    <div className={cn("overflow-hidden h-10 md:h-12", className)}>
      <motion.div
        className="flex items-center gap-8 md:gap-12 whitespace-nowrap will-change-transform"
        animate={{ x: [from, to] }}
        transition={{
          repeat: Infinity,
          duration: speed,
          ease: "linear",
        }}
        style={{ willChange: "transform" }}
      >
        {doubled}
        {repeated}
      </motion.div>
    </div>
  );
}
