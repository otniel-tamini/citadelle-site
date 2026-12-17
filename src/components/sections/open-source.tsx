"use client";

import Image from "next/image";
import { ShieldCheck, Wallet, Users, CheckCircle2 } from "lucide-react";
import { MagicCard } from "@/components/magicui/magic-card";
import { site } from "@/config/site";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "Souveraineté des données": ShieldCheck,
  "Coûts maîtrisés": Wallet,
  "Support local en français": Users,
};

export function OpenSource() {
  return (
    <section id="open-source" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image côté gauche */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-border/60 shadow-2xl">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop"
                  alt="Sécurité des données et protection numérique"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/20" />
              </div>
              {/* Carte overlay */}
              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-accent/25 bg-[#0E1524]/92 p-5 backdrop-blur">
                <p className="text-sm font-semibold text-text">Reprenez le contrôle de vos outils</p>
                <ul className="mt-3 space-y-2 text-xs text-muted">
                  {[
                    "Vos fichiers restent chez vous",
                    "Pas de licence par utilisateur",
                    "Un support local, réactif, en français",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {/* Décor */}
            <div className="pointer-events-none absolute -z-10 -left-6 -top-6 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
          </div>

          {/* Texte + cartes */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Pourquoi l'open source</p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-text md:text-5xl">
              Chaque mois, vous payez des licences pour des outils qui hébergent vos données ailleurs.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Et si vous repreniez la main ? Avec l’open source, vous gardez la propriété de vos données,
              vous maîtrisez vos coûts et vous êtes accompagné par un expert local.
            </p>

            <div className="mt-10 space-y-4">
              {site.openSourceCards.map((card) => {
                const Icon = ICONS[card.title] ?? ShieldCheck;
                return (
                  <MagicCard key={card.title} className="p-5 md:p-6">
                    <div className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-text">{card.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{card.description}</p>
                      </div>
                    </div>
                  </MagicCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
