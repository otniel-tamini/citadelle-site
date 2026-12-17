"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Confetti } from "@/components/magicui/confetti";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

const contactSchema = z.object({
  nom: z.string().min(2, "Le nom est requis (2 caractères minimum)."),
  entreprise: z.string().min(2, "L'entreprise est requise."),
  telephone: z.string().min(8, "Le téléphone est requis."),
  email: z.string().email("E-mail invalide."),
  besoin: z.enum([
    "cloud-prive",
    "sauvegardes",
    "wordpress",
    "messagerie",
    "glpi-odoo",
    "audit",
    "autre",
  ]),
  message: z.string().min(10, "Votre message est trop court (10 caractères minimum)."),
  // Honeypot : champ caché, doit rester vide
  honeypot: z.string().max(0, ""),
});

type ContactFormData = z.infer<typeof contactSchema>;

const BESOIN_LABELS: Record<string, string> = {
  "cloud-prive": "Cloud privé (Nextcloud + OnlyOffice)",
  sauvegardes: "Sauvegardes et supervision",
  wordpress: "Site WordPress sécurisé",
  messagerie: "Messagerie professionnelle",
  "glpi-odoo": "GLPI / Odoo ERP",
  audit: "Audit sécurité",
  autre: "Autre",
};

export function ContactForm({ prefillBesoin }: { prefillBesoin?: string }) {
  const [isSent, setIsSent] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      besoin: (prefillBesoin as ContactFormData["besoin"]) || "autre",
      honeypot: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: data.nom,
          entreprise: data.entreprise,
          telephone: data.telephone,
          email: data.email,
          besoin: BESOIN_LABELS[data.besoin],
          message: data.message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Échec de l'envoi.");
      }

      setIsSent(true);
      reset();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Une erreur est survenue.");
    }
  };

  if (isSent) {
    return (
      <div className="text-center py-16">
        <Confetti color="#D4A017" />
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-emerald-400/10 flex items-center justify-center text-emerald-400 mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-display text-2xl font-bold text-text">Message envoyé !</h3>
          <p className="text-muted max-w-sm">
            Nous avons bien reçu votre demande. Nous vous répondons sous 48 heures.
          </p>
          <Button variant="outline" onClick={() => { setIsSent(false); reset(); }}>
            Envoyer un autre message
          </Button>
        </div>
      </div>
    );
  }

  const fieldClass = (hasError?: boolean) =>
    cn(
      "w-full rounded-lg border bg-surface/50 px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-colors",
      hasError ? "border-red-400/70" : "border-border",
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="nom" className="block text-sm font-medium text-text">Nom <span className="text-accent">*</span></label>
          <input
            id="nom"
            autoComplete="name"
            aria-invalid={!!errors.nom}
            aria-describedby={errors.nom ? "nom-error" : undefined}
            {...register("nom")}
            className={fieldClass(!!errors.nom)}
            placeholder="Votre nom"
          />
          {errors.nom && <p id="nom-error" className="text-xs text-red-400" role="alert">{errors.nom.message}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="entreprise" className="block text-sm font-medium text-text">Entreprise / Structure <span className="text-accent">*</span></label>
          <input
            id="entreprise"
            autoComplete="organization"
            aria-invalid={!!errors.entreprise}
            aria-describedby={errors.entreprise ? "entreprise-error" : undefined}
            {...register("entreprise")}
            className={fieldClass(!!errors.entreprise)}
            placeholder="Nom de votre structure"
          />
          {errors.entreprise && <p id="entreprise-error" className="text-xs text-red-400" role="alert">{errors.entreprise.message}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="telephone" className="block text-sm font-medium text-text">Téléphone / WhatsApp <span className="text-accent">*</span></label>
          <input
            id="telephone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.telephone}
            aria-describedby={errors.telephone ? "telephone-error" : undefined}
            {...register("telephone")}
            className={fieldClass(!!errors.telephone)}
            placeholder="+226 64 45 85 14"
          />
          {errors.telephone && <p id="telephone-error" className="text-xs text-red-400" role="alert">{errors.telephone.message}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-text">E-mail <span className="text-accent">*</span></label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
            className={fieldClass(!!errors.email)}
            placeholder="vous@entreprise.bf"
          />
          {errors.email && <p id="email-error" className="text-xs text-red-400" role="alert">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="besoin" className="block text-sm font-medium text-text">Votre besoin <span className="text-accent">*</span></label>
        <select
          id="besoin"
          {...register("besoin")}
          className="w-full rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm text-text focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-colors"
        >
          {Object.entries(BESOIN_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block text-sm font-medium text-text">Message <span className="text-accent">*</span></label>
        <textarea
          id="message"
          rows={4}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
          className={fieldClass(!!errors.message)}
          placeholder="Décrivez votre besoin (ex : cloud privé pour 10 utilisateurs, messagerie @entreprise.bf, sauvegardes...)"
        />
        {errors.message && <p id="message-error" className="text-xs text-red-400" role="alert">{errors.message.message}</p>}
      </div>

      {/* Honeypot : invisible pour les humains, piège pour les bots */}
      <input
        {...register("honeypot")}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-px w-px opacity-0"
        aria-hidden="true"
      />

      <Button
        variant="shimmer"
        size="lg"
        className="w-full"
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting ? "Envoi en cours..." : "Demander mon devis gratuit"}
      </Button>
      <p className="text-xs text-muted text-center">Réponse sous 48h. Aucun spam, vos informations restent confidentielles.</p>
    </form>
  );
}
