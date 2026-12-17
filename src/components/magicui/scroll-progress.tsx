"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/cn";

export function ScrollProgress({
  className,
  height = "3px",
}: {
  className?: string;
  height?: string;
} = {}) {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      className={cn(
        "fixed top-0 left-0 h-[3px] w-full z-[60]",
        className,
      )}
      style={{ height }}
    >
      <motion.div
        className="h-full bg-gradient-to-r from-accent via-accent-gradient to-transparent shadow-[0_0_10px_rgba(212,160,23,0.6)]"
        style={{ width }}
      />
    </div>
  );
}
