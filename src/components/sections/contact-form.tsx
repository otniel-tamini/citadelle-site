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
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center text-success mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-display text-2xl font-bold text-text">Message envoyé !</h3>
          <p className="text-muted">
            Nous avons bien reçu votre demande. Otniel vous répondra sous 48 heures.
          </p>
          <Button variant="outline" onClick={() => reset()}>
            Envoyer un autre message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-text">Nom *</label>
          <input
            {...register("nom")}
            className={cn(
              "w-full rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all",
              errors.nom && "border-destructive/50",
            )}
            placeholder="Jean Kaboré"
          />
          {errors.nom && (
            <p className="text-xs text-destructive/70">{errors.nom.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-text">Entreprise *</label>
          <input
            {...register("entreprise")}
            className={cn(
              "w-full rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all",
              errors.entreprise && "border-destructive/50",
            )}
            placeholder="Ma SARL"
          />
          {errors.entreprise && (
            <p className="text-xs text-destructive/70">{errors.entreprise.message}</p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-text">Téléphone *</label>
          <input
            {...register("telephone")}
            className={cn(
              "w-full rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all",
              errors.telephone && "border-destructive/50",
            )}
            placeholder="+226 64 45 85 14"
          />
          {errors.telephone && (
            <p className="text-xs text-destructive/70">{errors.telephone.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-text">E-mail *</label>
          <input
            {...register("email")}
            type="email"
            className={cn(
              "w-full rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all",
              errors.email && "border-destructive/50",
            )}
            placeholder="jean@entreprise.bf"
          />
          {errors.email && (
            <p className="text-xs text-destructive/70">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-text">Votre besoin *</label>
        <select
          {...register("besoin")}
          className="w-full rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
        >
          {Object.entries(BESOIN_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-text">Message *</label>
        <textarea
          {...register("message")}
          rows={4}
          className={cn(
            "w-full rounded-lg border border-border bg-surface/50 px-4 py-3 text-sm text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all",
            errors.message && "border-destructive/50",
          )}
          placeholder="Décrivez votre besoin (ex: cloud privé pour 10 utilisateurs, messagerie @entreprise.bf...)"
        />
        {errors.message && (
          <p className="text-xs text-destructive/70">{errors.message.message}</p>
        )}
      </div>

      {/* Honeypot : invisible pour les humains, piège pour les bots */}
      <input
        {...register("honeypot")}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px" }}
        aria-hidden="true"
      />

      <Button
        variant="shimmer"
        size="lg"
        className="w-full"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Envoi en cours..." : "Envoyer la demande"}
      </Button>
    </form>
  );
}
