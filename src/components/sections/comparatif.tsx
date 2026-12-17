"use client";

import { CheckCircle2, Minus } from "lucide-react";
import { Reveal } from "@/components/magicui/reveal";

export function Comparatif() {
  const rows = [
    {
      critere: "Coût par utilisateur / mois",
      proprietaire: "12–30 € (licence + abonnement)",
      citadelle: "Hébergement + maintenance, pas de licence par utilisateur",
    },
    {
      critere: "Localisation des données",
      proprietaire: "Serveurs du fournisseur (souvent hors UE)",
      citadelle: "Vos serveurs, chez vous ou cloud privé au Burkina Faso",
    },
    {
      critere: "Personnalisation",
      proprietaire: "Limitée aux options du fournisseur",
      citadelle: "Totale (code source ouvert, adapté à vos processus)",
    },
    {
      critere: "Dépendance au fournisseur",
      proprietaire: "Verrou propriétaire (vendor lock-in)",
      citadelle: "Aucune, vous êtes propriétaire de votre instance",
    },
    {
      critere: "Support en français",
      proprietaire: "Souvent en anglais, délais variables",
      citadelle: "Support local en français, à Ouagadougou",
    },
  ];

  return (
    <section id="comparatif" className="py-20 md:py-28 border-y border-border/50 bg-bg/30">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto max-w-3xl text-center mb-14 md:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Comparatif</p>
          <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold tracking-tight text-text">
            Propriétaire vs Citadelle
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Une comparaison honnête pour vous aider à choisir la solution la plus adaptée à votre structure.
          </p>
        </Reveal>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface/60 backdrop-blur">
          <div className="hidden md:grid md:grid-cols-[1.1fr_1fr_1fr] bg-surface/80 border-b border-border/60 text-xs font-semibold uppercase tracking-wider text-muted">
            <div className="px-6 py-4">Critère</div>
            <div className="px-6 py-4">Solutions propriétaires</div>
            <div className="px-6 py-4 text-accent">Approche Citadelle</div>
          </div>

          {rows.map((row) => (
            <div key={row.critere} className="grid gap-3 border-b border-border/50 px-5 py-5 md:grid-cols-[1.1fr_1fr_1fr] md:gap-0 md:px-0 md:py-0 last:border-b-0">
              <div className="md:px-6 md:py-5">
                <p className="text-sm font-semibold text-text">{row.critere}</p>
              </div>
              <div className="md:px-6 md:py-5 md:border-l md:border-border/40">
                <p className="text-[11px] uppercase tracking-wider text-muted mb-1 md:hidden">Propriétaire</p>
                <p className="text-sm text-muted flex items-start gap-2">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-muted/70" />
                  <span>{row.proprietaire}</span>
                </p>
              </div>
              <div className="md:px-6 md:py-5 md:border-l md:border-accent/20 md:bg-accent/[0.04]">
                <p className="text-[11px] uppercase tracking-wider text-accent mb-1 md:hidden">Citadelle</p>
                <p className="text-sm text-text/90 flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{row.citadelle}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-border/60 bg-surface/40 p-5 md:p-6">
          <p className="text-sm leading-relaxed text-muted">
            <span className="font-semibold text-text">Note honnête :</span> une solution propriétaire reste pertinente pour certains besoins très spécifiques ou des équipes déjà formées sur un écosystème donné. Citadelle vous aide à choisir la bonne option, sans parti pris.
          </p>
        </div>
      </div>
    </section>
  );
}
