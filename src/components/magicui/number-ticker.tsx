"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Number Ticker
 * Affiche une valeur (depuis config/site.ts) avec une légère animation d'apparition.
 * Usage : bande de preuves rapides sous le Hero.
 */
interface NumberTickerProps {
  label: string;
  value: string;
  suffix?: string;
  className?: string;
}

export function NumberTicker({
  label,
  value,
  suffix,
  className,
}: NumberTickerProps) {
  return (
    <div className={cn("flex flex-col items-center text-center", className)}>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-2xl md:text-4xl font-display font-bold text-accent"
      >
        {value}{suffix ? <span className="text-accent/60 ml-1">{suffix}</span> : null}
      </motion.span>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-1 text-xs text-muted uppercase tracking-wider"
      >
        {label}
      </motion.span>
    </div>
  );
}
