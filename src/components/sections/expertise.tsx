"use client";

import Image from "next/image";
import { Link as LinkIcon, Mail, Phone, Award, MapPin, ShieldCheck } from "lucide-react";
import { site } from "@/config/site";

export function Expertise() {
  const f = site.founder;
  const skills = site.skills;

  return (
    <section id="expertise" className="py-20 md:py-28 border-y border-border/50 bg-bg/30">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Visuel */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-border/60 shadow-2xl">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
                  alt="Infrastructure technologique sécurisée"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/30 to-transparent" />
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-accent/25 bg-[#0E1524]/92 p-5 backdrop-blur">
                <p className="text-sm font-semibold text-text">Un interlocuteur unique, local et réactif</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  De l’audit au déploiement, puis à la maintenance — vous savez exactement qui s’occupe de votre infrastructure.
                </p>
              </div>
            </div>
            <div className="pointer-events-none absolute -z-10 -right-6 -top-6 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
          </div>

          {/* Contenu */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Expertise</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold tracking-tight text-text">
              Un ingénieur DevOps certifié, à votre service.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              {f.bio}
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-surface/70 p-6 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xl font-bold text-accent ring-1 ring-accent/30">
                  {f.name.split(" ")[0][0]}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl font-bold text-text">{f.name}</h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
                      <Award className="h-3.5 w-3.5" /> {f.certifications[0]}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{f.title} • Fondateur de Citadelle</p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                    <MapPin className="h-4 w-4 text-accent" /> {f.location}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a href={site.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg border border-border/60 bg-bg/30 px-4 py-3 text-sm text-text hover:border-accent/40 transition-colors">
                  <Phone className="h-4 w-4 text-accent" /> {site.contact.whatsapp}
                </a>
                <a href={`mailto:${f.email}`} className="flex items-center gap-3 rounded-lg border border-border/60 bg-bg/30 px-4 py-3 text-sm text-text hover:border-accent/40 transition-colors">
                  <Mail className="h-4 w-4 text-accent" /> {f.email}
                </a>
                <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg border border-border/60 bg-bg/30 px-4 py-3 text-sm text-text hover:border-accent/40 transition-colors sm:col-span-2">
                  <LinkIcon className="h-4 w-4 text-accent" /> Voir le profil LinkedIn
                </a>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent" /> Compétences clés
              </p>
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs font-medium text-text/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
