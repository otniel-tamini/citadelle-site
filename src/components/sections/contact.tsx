"use client";

import Image from "next/image";
import { Mail, Phone, Link as LinkIcon, MapPin, Clock } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { site } from "@/config/site";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-28">
      {/* Fond image + overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop"
          alt="Réseau mondial sécurisé"
          fill
          className="object-cover opacity-20"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B14] via-[#070B14]/90 to-[#070B14]" />
        <div className="absolute top-1/2 left-1/2 h-[320px] w-[320px] md:h-[700px] md:w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne CTA */}
          <div className="lg:col-span-5">
            <div className="mb-10 text-center lg:text-left">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-xs font-bold tracking-tight text-accent">
                Devis gratuit sous 48 h
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-text md:text-5xl">
                Prêt à mettre vos données à l’abri ?
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                Demandez un devis gratuit. Nous vous répondons sous 48 heures et nous vous proposons
                une solution adaptée à votre structure.
              </p>
            </div>

            <div className="space-y-5 rounded-2xl border border-border/60 bg-surface/60 p-6 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-text">WhatsApp</p>
                  <a href={site.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:text-accent/80">
                    {site.contact.whatsapp}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-text">E-mail</p>
                  <a href={`mailto:${site.contact.email}`} className="text-sm text-accent hover:text-accent/80">
                    {site.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                  <LinkIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-text">LinkedIn</p>
                  <a href={site.founder.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:text-accent/80">
                    Otniel TAMINI
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-text">Ville</p>
                  <p className="text-sm text-muted">{site.contact.city}, {site.contact.country}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-text">Horaires</p>
                  <p className="text-sm text-muted">{site.contact.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-surface/90 p-6 shadow-[0_0_40px_rgba(212,160,23,0.08)] backdrop-blur md:p-10">
              <div className="mb-6">
                <h3 className="font-display text-2xl font-bold text-text">Demander un devis</h3>
                <p className="mt-2 text-sm text-muted">Décrivez votre besoin, nous vous recontactons rapidement.</p>
              </div>
              <ContactForm prefillBesoin={undefined} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
