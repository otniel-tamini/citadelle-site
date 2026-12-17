"use client";

import { motion } from "framer-motion";
import { Search, FileText, Rocket, Headphones } from "lucide-react";
import { site } from "@/config/site";

const STEP_ICONS: Record<number, React.ComponentType<{ className?: string }>> = {
  1: Search,
  2: FileText,
  3: Rocket,
  4: Headphones,
};

export function Methode() {
  return (
    <section id="methode" className="py-20 md:py-28 border-y border-border/50">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center mb-14 md:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Notre méthode</p>
          <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold tracking-tight text-text">
            Une mise en place simple, claire et maîtrisée
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Quatre étapes pour déployer vos solutions open source en toute sérénité, sans interruption de votre activité.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {site.methodSteps.map((step, index) => {
            const Icon = STEP_ICONS[step.step] ?? Search;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative rounded-2xl border border-border bg-surface/70 p-6 backdrop-blur"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-display text-4xl font-bold text-accent/20">
                    0{step.step}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-text">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>

                {/* connecteur visuel (desktop) */}
                {index < site.methodSteps.length - 1 && (
                  <div className="hidden xl:block absolute top-10 -right-3 h-px w-6 bg-accent/30" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
