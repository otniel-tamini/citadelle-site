"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { useEffect, useState } from "react";

export function ScrollToTop() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";
  const [visible, setVisible] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    visible ? (
      <Link
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={cn(
          "fixed bottom-6 left-6 z-[70] w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center shadow-[0_0_20px_rgba(212,160,23,0.4)] hover:shadow-[0_0_30px_rgba(212,160,23,0.6)] transition-all",
        )}
        aria-label="Retour en haut"
      >
        <ArrowUp className="w-6 h-6" />
      </Link>
    ) : null
  );
}
