"use client";

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Reveal } from "@/components/magicui/reveal";
import { site } from "@/config/site";

export function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28 border-y border-border/50">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">FAQ</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold tracking-tight text-text">
              Questions fréquentes
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Les réponses aux questions qu'on nous pose le plus souvent avant un déploiement.
            </p>
            <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-5">
              <p className="text-sm font-medium text-text">Vous avez un cas particulier ?</p>
              <p className="mt-2 text-sm text-muted">Écrivez-nous sur WhatsApp, on vous répond rapidement.</p>
              <a href={site.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-sm font-semibold text-accent hover:text-accent/80">
                Discuter sur WhatsApp →
              </a>
            </div>
          </Reveal>

          <div className="rounded-2xl border border-border bg-surface/60 p-4 md:p-6 backdrop-blur">
            <Accordion type="single" collapsible className="space-y-2">
              {site.faq.map((item) => (
                <AccordionItem key={item.q} value={item.q} className="px-2">
                  <AccordionTrigger className="text-text font-medium text-sm md:text-base hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted text-sm md:text-base leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
