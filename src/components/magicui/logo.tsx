"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/cn";

export function Logo({
  className,
  height = "36px",
  variant = "auto",
}: {
  className?: string;
  height?: string;
  variant?: "auto" | "light" | "dark" | "icon";
}) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  useEffect(() => setMounted(true), []);

  const isDark = mounted ? resolvedTheme === "dark" : true; // défaut: thème sombre du site
  const src =
    variant === "icon"
      ? "/brand/citadelle-icone.svg"
      : variant === "light"
        ? "/brand/citadelle-logo-clair.svg"
        : variant === "dark"
          ? "/brand/citadelle-logo-sombre.svg"
          : isDark
            ? "/brand/citadelle-logo-clair.svg"
            : "/brand/citadelle-logo-sombre.svg";

  const h = parseInt(height, 10) || 36;
  const w = variant === "icon" ? h : Math.round(h * 3.6);

  return (
    <div className={cn("flex items-center", className)} style={{ height }}>
      <Image
        src={src}
        alt="Citadelle"
        width={w}
        height={h}
        priority
        className="h-full w-auto"
      />
    </div>
  );
}
