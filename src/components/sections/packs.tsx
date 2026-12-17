"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Check, ChevronRight } from "lucide-react";

/**
 * PackCard
 * Carte de formule avec néon doré, badge optionnel "Le plus choisi",
 * liste d'inclusions et bouton Pulsating Button.
 */
interface PackCardProps {
  pack: (typeof site.packs)[number];
  isSelected?: boolean;
  onSelect: (pack: (typeof site.packs)[number]) => void;
}

export function PackCard({ pack, isSelected, onSelect }: PackCardProps) {
  const borderColor = pack.badge ? "border-accent/50" : "border-border";
  const bg = pack.badge ? "bg-surface/60" : "bg-surface";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn(
        "relative rounded-2xl p-8 md:p-10 border transition-all duration-300",
        isSelected ? "border-accent bg-accent/5 shadow-[0_0_40px_rgba(212,160,23,0.15)]" : borderColor,
        bg,
      )}
    >
      {/* Badge "Le plus choisi" */}
      {pack.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold tracking-tight shadow-[0_0_15px_rgba(212,160,23,0.5)]">
            {pack.badge}
          </span>
        </div>
      )}

      <h3 className="font-display text-2xl md:text-3xl font-bold text-text mb-2">
        {pack.name}
      </h3>
      <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-6">
        {pack.summary}
      </p>

      <p className="text-muted text-sm leading-relaxed mb-8">
        {pack.description}
      </p>

      {/* Prix */}
      <div className="mb-8">
        <span className="font-display text-3xl font-bold text-text">
          {pack.price.split(" ")[0]}
        </span>
        <span className="text-muted text-sm">
          {pack.price.replace(/^[^ ]+ /, "")} {pack.period}
        </span>
      </div>

      {/* Inclusions */}
      <ul className="space-y-3 mb-8">
        {pack.includes.map((item, i) => (
          <li key={i} className="flex items-center gap-3 text-sm text-muted">
            <Check className="w-4 h-4 text-success flex-shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <Button
        variant="pulsating"
        size="lg"
        className="w-full"
        onClick={() => onSelect(pack)}
      >
        {pack.cta} <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </motion.div>
  );
}

export function Packs({ onSelect }: { onSelect: (pack: (typeof site.packs)[number]) => void }) {
  const packs = site.packs;
  const recommended = packs.find((p) => p.badge);

  return (
    <section id="packs" className="py-20 md:py-28 border-y border-border/50 bg-bg/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-text tracking-tight mb-6">
            Nos packs de services
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            Trois formules pour protéger votre infrastructure, de la sauvegarde
            simple à la solution sur mesure pour administrations et ONG.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-start">
          {packs.map((pack) => (
            <PackCard
              key={pack.id}
              pack={pack}
              isSelected={pack.id === "pro"}
              onSelect={onSelect}
            />
          ))}
        </div>

        {/* Mention rassurante */}
        <div
          className="mt-12 md:mt-16 p-6 md:p-8 rounded-xl border border-accent/30 bg-accent/5 text-center"
        >
          <p className="text-sm text-muted mb-2">
            Devis gratuit sous 48 h.
          </p>
          <p className="text-sm text-text">
            Paiement par Orange Money, Moov Money ou virement bancaire.
          </p>
        </div>
      </div>
    </section>
  );
}
