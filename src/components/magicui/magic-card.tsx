"use client";

import * as React from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Magic Card
 * Carte avec un halo de lumière qui suit la souris (effet premium).
 * Usage : cartes "Pourquoi l'open source" et cartes services.
 */
interface MagicCardProps {
  children: React.ReactNode;
  className?: string;
  hoverClassName?: string;
}

export function MagicCard({
  children,
  className,
  hoverClassName,
}: MagicCardProps) {
  const x = useMotionValue<number>(0.5);
  const y = useMotionValue<number>(0.5);

  const xSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const ySpring = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
      className={cn(
        "relative rounded-xl border border-border bg-surface p-6 transition-all duration-300 group",
        className,
        hoverClassName,
      )}
    >
      {/* Halo lumineux qui suit la souris */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [xSpring, ySpring] as any,
            ([xVal, yVal]: any) =>
              `radial-gradient(600px circle at ${xVal * 100}% ${yVal * 100}%, rgba(212, 160, 23, 0.18), transparent 40%)`,
          ),
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
