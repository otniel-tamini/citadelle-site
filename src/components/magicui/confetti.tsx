"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface ConfettiProps {
  color?: string;
  className?: string;
}

export function Confetti({ color = "#D4A017", className }: ConfettiProps) {
  const pieces = React.useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        x: 0,
        y: 0,
        rotate: Math.random() * 360,
        color,
        size: Math.random() * 8 + 4,
        delay: Math.random() * 0.8,
        duration: 1.2 + Math.random() * 1.2,
      })),
    [color],
  );

  return (
    <div className={cn("pointer-events-none", className)}>
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute top-1/2 left-1/2 rounded-full"
          style={{
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
          }}
          animate={{
            x: [0, Math.random() * 300 - 150],
            y: [0, Math.random() * 300 - 150],
            rotate: [piece.rotate, piece.rotate + 720],
            opacity: [0, 1, 0],
          }}
          transition={{
            delay: piece.delay,
            duration: piece.duration,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
