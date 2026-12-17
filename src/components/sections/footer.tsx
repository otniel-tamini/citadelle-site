"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/magicui/logo";
import { site } from "@/config/site";

export function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-border/60 bg-[#050912]">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo height="40px" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Déploiement, personnalisation, sécurisation et maintenance de solutions open source pour
              les entreprises, institutions, écoles et ONG au Burkina Faso.
            </p>
            <p className="mt-4 text-sm font-medium text-accent">{site.brand.mainSlogan}</p>
            <div className="mt-6 space-y-2 text-sm text-muted">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /> {site.contact.city}, {site.contact.country}</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent" /> {site.contact.whatsapp}</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /> {site.contact.email}</p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-text">Navigation</h4>
            <ul className="mt-4 space-y-3">
              {site.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-text">Contact</h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={site.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-accent">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={site.founder.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-accent">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`} className="text-sm text-muted hover:text-accent">
                  E-mail
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-xs text-muted">Paiement accepté</p>
              <p className="mt-1 text-sm text-text/90">Orange Money · Moov Money · Virement</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/50 pt-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs text-muted">
              © {year} Citadelle — Fait à Ouagadougou 🇧🇫
            </p>
            <p className="mt-1 text-xs text-muted/80">
              Citadelle est une marque de <span className="text-text/80">{site.brand.parent}</span> · {site.brand.parentSlogan}
            </p>
          </div>
          <div className="flex gap-4">
            {site.footer.legal.map((item) => (
              <span key={item.label} className="text-xs text-muted/70">
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
