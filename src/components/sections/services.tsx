"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Clock, FileCheck2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { Reveal } from "@/components/magicui/reveal";
import { cn } from "@/lib/cn";

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  "cloud-prive": {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    alt: "Collaboration en équipe sur le cloud privé",
  },
  sauvegardes: {
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
    alt: "Infrastructure serveur sécurisée et supervisée",
  },
  wordpress: {
    src: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1200&auto=format&fit=crop",
    alt: "Conception d'un site web professionnel",
  },
  messagerie: {
    src: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?q=80&w=1200&auto=format&fit=crop",
    alt: "Messagerie professionnelle d'entreprise",
  },
  "glpi-odoo": {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    alt: "Tableau de bord de gestion d'entreprise",
  },
  audit: {
    src: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
    alt: "Audit et sécurisation des systèmes informatiques",
  },
};

export function Services() {
  const [selected, setSelected] = React.useState<(typeof site.services)[number] | null>(null);
  const complementary = site.services.filter((s) => ["glpi-odoo", "audit"].includes(s.id));

  return (
    <section id="services" className="py-20 md:py-28 border-y border-border/50 bg-bg/30">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto max-w-3xl text-center mb-14 md:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Accompagnement</p>
          <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold tracking-tight text-text">
            Et pour aller plus loin
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Au-delà des solutions phares, nous vous accompagnons aussi sur l’audit, la sécurisation, la gestion informatique et les outils métiers.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {complementary.map((service) => {
            const img = SERVICE_IMAGES[service.id] ?? SERVICE_IMAGES.audit;
            return (
              <article
                key={service.id}
                className="group overflow-hidden rounded-2xl border border-border bg-surface/70 backdrop-blur transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_0_30px_rgba(212,160,23,0.10)]"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1524] via-[#0E1524]/20 to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full border border-accent/30 bg-[#0E1524]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent backdrop-blur">
                    {service.subtitle.split(" (")[0]}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-text">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>

                  <div className="mt-5 flex items-center gap-4 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-accent" />
                      {service.detail.duree}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FileCheck2 className="h-3.5 w-3.5 text-emerald-400" />
                      {service.detail.livrables.length} livrables
                    </span>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setSelected(service)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
                    >
                      Voir les détails <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href={site.contact.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted hover:text-text transition-colors"
                    >
                      Demander un devis
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-lg p-0 overflow-hidden">
          {selected && (
            <>
              <div className="relative h-44">
                <Image
                  src={(SERVICE_IMAGES[selected.id] ?? SERVICE_IMAGES.audit).src}
                  alt={(SERVICE_IMAGES[selected.id] ?? SERVICE_IMAGES.audit).alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 512px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
              </div>
              <div className="p-6">
                <DialogTitle className="font-display text-2xl font-bold text-text">{selected.title}</DialogTitle>
                <p className="mt-1 text-sm text-accent">{selected.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{selected.description}</p>

                <div className="mt-5">
                  <h4 className="font-semibold text-text">Ce qui est livré</h4>
                  <ul className="mt-3 space-y-2">
                    {selected.detail.livrables.map((l) => (
                      <li key={l} className="flex items-start gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 grid gap-3 text-sm text-muted sm:grid-cols-2">
                  <div className="rounded-lg border border-border/60 bg-bg/40 p-3">
                    <span className="block text-xs uppercase tracking-wider text-muted/80">Durée typique</span>
                    <span className="mt-1 block font-medium text-text">{selected.detail.duree}</span>
                  </div>
                  <div className="rounded-lg border border-border/60 bg-bg/40 p-3">
                    <span className="block text-xs uppercase tracking-wider text-muted/80">Prérequis</span>
                    <span className="mt-1 block font-medium text-text">{selected.detail.prerequisites.join(", ")}</span>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <a href={site.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button variant="shimmer" size="lg" className="w-full">Demander un devis</Button>
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
