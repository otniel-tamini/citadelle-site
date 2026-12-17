"use strict";

import * as React from "react";
import { cn } from "@/lib/cn";

/**
 * Border Beam
 * Un faisceau lumineux doré qui tourne autour de son contenu.
 * Usage : encadrer le visuel principal du Hero.
 */
export function BorderBeam({
  children,
  className,
  color = "#D4A017",
  size = "2px",
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
  size?: string;
}) {
  return (
    <div
      className={cn(
        "relative inline-block p-[3px] bg-gradient-to-r from-accent via-accent-gradient to-transparent rounded-lg",
        className,
      )}
    >
      <div
        className="relative bg-surface rounded-lg"
        style={{ border: `${size} solid transparent` }}
      >
        {children}
      </div>
      {/* Faisceau tournant simulé par une bordure animée */}
      <div
        className="absolute inset-0 rounded-lg border border-accent/40 opacity-60 animate-[spin_8s_linear_infinite] shadow-[0_0_15px_rgba(212,160,23,0.4)]"
        style={{ pointerEvents: "none" }}
      />
    </div>
  );
}
