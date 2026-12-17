"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export function WhatsAppFloat() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Link
      href={site.contact.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-6 right-6 z-[70] flex items-center gap-2 px-4 py-3 rounded-full bg-accent text-accent-foreground font-bold shadow-[0_0_25px_rgba(212,160,23,0.4)] hover:shadow-[0_0_40px_rgba(212,160,23,0.6)] hover:scale-105 transition-all duration-300",
        isDark ? "text-accent-foreground" : "text-surface",
      )}
      aria-label="Discuter sur WhatsApp"
    >
      <Phone className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </Link>
  );
}
