"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Orbiting Circles
 * Disposition d'éléments enfants en cercle autour d'un centre, avec rotation continue.
 * Chaque enfant reste droit grâce à une contre-rotation.
 * Les valeurs de transform sont arrondies pour éviter tout désaccord d'hydratation
 * entre le rendu serveur et le client.
 */
interface OrbitingCirclesProps {
  children: React.ReactNode[];
  className?: string;
  radius?: number; // rayon du cercle en px
  duration?: number; // durée d'un tour complet en secondes
}

export function OrbitingCircles({
  children,
  className,
  radius = 80,
  duration = 12,
}: OrbitingCirclesProps) {
  const count = React.Children.count(children);
  if (count === 0) return null;

  const angleStep = 360 / count;

  // Pré-calcule les positions arrondies pour éviter les variations de décimales
  // entre le rendu serveur et le client (hydratation).
  const positions = React.useMemo(
    () =>
      React.Children.toArray(children).map((_, i) => {
        const angle = (i * angleStep * Math.PI) / 180;
        return {
          x: Math.round(Math.cos(angle) * radius * 10) / 10,
          y: Math.round(Math.sin(angle) * radius * 10) / 10,
        };
      }),
    [children, radius, angleStep],
  );

  return (
    <div
      className={cn("relative inline-block", className)}
      style={{ width: radius * 2 + 40, height: radius * 2 + 40 }}
    >
      {/* Cercle guide discret */}
      <div
        className="absolute inset-0 border border-border/30 rounded-full animate-[spin_12s_linear_infinite]"
        style={{ animationDuration: `${duration}s` }}
      />

      {React.Children.toArray(children).map((child, i) => {
        const { x, y } = positions[i];

        return (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2"
            style={{
              transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
            }}
            animate={{
              rotate: [0, -360], // contre-rotation pour garder l'enfant droit
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {child}
          </motion.div>
        );
      })}
    </div>
  );
}
