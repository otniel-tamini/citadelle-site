"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, MessageCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/magicui/logo";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { label: "Solutions", href: "#solutions" },
  { label: "Accompagnement", href: "#services" },
  { label: "Méthode", href: "#methode" },
  { label: "Expertise", href: "#expertise" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="sticky top-0 z-50 border-b border-border/50 bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="#hero" className="flex items-center shrink-0" aria-label="Accueil Citadelle">
          <Logo height="34px" />
        </Link>

        {/* Liens desktop */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted hover:text-text transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border/60 bg-surface/40 text-muted hover:text-text hover:border-accent/40 transition-colors"
            aria-label={mounted && isDark ? "Passer en mode clair" : "Passer en mode sombre"}
          >
            {mounted && isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Button asChild variant="shimmer" size="sm" className="hidden sm:inline-flex">
            <Link href="#contact">Devis gratuit</Link>
          </Button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border/60 bg-surface/40 text-text"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <div className="md:hidden border-t border-border/50 bg-bg/95 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted hover:bg-surface/60 hover:text-text transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-border/50">
              <a
                href={site.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-3 rounded-lg bg-accent text-[#070B14] font-semibold"
              >
                <MessageCircle className="h-4 w-4" /> Discuter sur WhatsApp
                <ExternalLink className="h-4 w-4 ml-auto" />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
