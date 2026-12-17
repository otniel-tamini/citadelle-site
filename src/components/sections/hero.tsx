"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, ShieldCheck, Clock, MapPin, CheckCircle2, Lock, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { AnimatedGradientText } from "@/components/magicui/animated-gradient-text";
import { WordRotate } from "@/components/magicui/word-rotate";
import { BorderBeam } from "@/components/magicui/border-beam";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Hero — section principale.
 * Objectif : comprendre l'offre en 10 secondes, faire confiance, contacter.
 */
export function Hero() {
  const stats = site.stats;

  const [particles, setParticles] = useState<Array<{ left: number; top: number; opacity: number }>>([]);

  useEffect(() => {
    setParticles(
      [1, 2, 3, 4, 5, 6].map((i) => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        opacity: 0.25 + i * 0.06,
      })),
    );
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden px-4 pt-20 pb-12 md:pt-28 md:pb-20">
      {/* Fond : dégradé + halo */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,160,23,0.12),_transparent_55%)]" />
        <div className="absolute top-1/3 right-0 h-[320px] w-[320px] md:h-[520px] md:w-[520px] -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[220px] w-[220px] md:h-[320px] md:w-[320px] rounded-full bg-amber-500/10 blur-[100px]" />
        {/* Grille discrète */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #D4A017 1px, transparent 1px), linear-gradient(to bottom, #D4A017 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        {/* Particules dorées */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {particles.map((p, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-accent"
              style={{
                width: 3 + i * 2,
                height: 3 + i * 2,
                opacity: p.opacity,
                left: `${p.left}%`,
                top: `${p.top}%`,
              }}
              animate={{ opacity: [0.2, 0.7, 0.2], y: [0, -18, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne texte */}
          <div className="lg:col-span-6">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <AnimatedShinyText className="text-[11px] md:text-xs">
                Open source · Hébergement local · Support en français
              </AnimatedShinyText>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-text md:text-5xl lg:text-6xl">
              Vos données,{" "}
              <span className="relative inline-block">
                <AnimatedGradientText>bien gardées.</AnimatedGradientText>
                <span className="absolute -bottom-2 left-0 h-1 w-full rounded-full bg-gradient-to-r from-accent to-transparent opacity-70" />
              </span>
            </h1>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-lg md:text-xl">
              <span className="text-muted">Vos systèmes :</span>
              <WordRotate
                words={["Sauvegardés", "Chiffrés", "Surveillés", "Sous votre contrôle"]}
                className="font-semibold text-accent"
              />
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Nous déployons, sécurisons et maintenons vos solutions open source
              (cloud privé, messagerie, sauvegardes, sites web) pour que vous{" "}
              <span className="text-text font-medium">économisiez sur les licences</span> et{" "}
              <span className="text-text font-medium">gardiez vos données chez vous</span>, au Burkina Faso.
            </p>

            {/* Points de confiance */}
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Devis gratuit
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-emerald-400" /> Réponse sous 48 h
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400" /> Basé à Ouagadougou
              </span>
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button asChild variant="shimmer" size="lg" className="w-full sm:w-auto px-8">
                <Link href="#contact">Obtenir un devis gratuit</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto gap-2 border-accent/40 hover:bg-accent/10">
                <Link href={site.contact.whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" /> Discuter sur WhatsApp
                </Link>
              </Button>
            </div>

            <p className="mt-5 text-xs text-muted/80">
              {site.brand.secondarySlogans[0]}
            </p>
          </div>

          {/* Colonne visuel : photo réelle + cartes flottantes */}
          <div className="relative lg:col-span-6">
            <BorderBeam className="w-full shadow-[0_0_50px_rgba(212,160,23,0.18)]">
              <div className="relative overflow-hidden rounded-2xl bg-surface">
                {/* Image principale */}
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop"
                    alt="Infrastructure serveur sécurisée dans un datacenter"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Overlay pour lisibilité et ambiance */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/30 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/50 to-transparent" />

                  {/* Badge flottant haut gauche */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="absolute left-4 top-4 flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-[#0E1524]/90 px-3 py-2 backdrop-blur"
                  >
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                    <span className="text-xs font-medium text-emerald-300">Systèmes surveillés</span>
                  </motion.div>

                  {/* Carte flottante bas droite */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="absolute bottom-4 right-4 w-[200px] sm:w-[220px] max-w-[calc(100%-2rem)] rounded-xl border border-accent/30 bg-[#0E1524]/92 p-4 shadow-xl backdrop-blur"
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-accent" />
                      <span className="text-sm font-semibold text-white">Protection active</span>
                    </div>
                    <div className="space-y-2 text-xs text-slate-300">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Sauvegarde chiffrée
                      </div>
                      <div className="flex items-center gap-2">
                        <Lock className="h-3.5 w-3.5 text-emerald-400" /> Accès sécurisé
                      </div>
                      <div className="flex items-center gap-2">
                        <Server className="h-3.5 w-3.5 text-emerald-400" /> Données hébergées chez vous
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Bande info sous l'image */}
                <div className="grid grid-cols-3 divide-x divide-border/60 border-t border-border/60 bg-surface/80">
                  {[
                    { icon: ShieldCheck, label: "Sécurité" },
                    { icon: Server, label: "Souveraineté" },
                    { icon: Clock, label: "Maintenance" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-center gap-2 px-3 py-4 text-xs md:text-sm text-muted">
                      <item.icon className="h-4 w-4 text-accent" />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </BorderBeam>

            {/* petit accent décoratif */}
            <div className="pointer-events-none absolute -right-6 -top-6 -z-10 h-32 w-32 rounded-full border border-accent/20" />
            <div className="pointer-events-none absolute -bottom-4 -left-4 -z-10 h-24 w-24 rounded-full bg-accent/10 blur-2xl" />
          </div>
        </div>

        {/* Preuves rapides */}
        <div className="mt-14 border-t border-border/50 pt-8 md:mt-16 md:pt-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Votre partenaire local</p>
              <p className="mt-2 max-w-md text-sm text-muted">
                Un accompagnement de proximité pour les entreprises, écoles, ONG et institutions au Burkina Faso.
              </p>
            </div>
            {stats.some((s) => s.value !== "TODO") ? (
              <div className="flex flex-wrap gap-8 md:gap-12">
                {stats.filter((s) => s.value !== "TODO").map((stat) => (
                  <NumberTicker key={stat.label} label={stat.label} value={stat.value} suffix={stat.suffix} />
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Basé à Ouagadougou</span>
                <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Support en français</span>
                <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Solutions open source</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
