"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cloud, Mail, ShieldCheck, Globe } from "lucide-react";
import { siNextcloud, siOnlyoffice, siWordpress, siGitlab, siMysql, siPostgresql, siMongodb, siProxmox } from "simple-icons";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/magicui/reveal";
import { site } from "@/config/site";

type SimpleIcon = { title: string; path: string; hex: string };
type LogoItem = { icon?: SimpleIcon; label: string };

function BrandLogo({ icon, label }: LogoItem) {
  if (!icon) {
    return (
      <span className="inline-flex items-center rounded-md border border-border bg-surface/70 px-3 py-1.5 text-xs font-semibold text-text/90">
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/70 px-3 py-1.5 text-xs font-semibold text-text/90">
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" style={{ color: `#${icon.hex}` }} aria-hidden="true">
        <path d={icon.path} />
      </svg>
      {label}
    </span>
  );
}

const moreSolutions: Array<{ icon: SimpleIcon; label: string; desc: string }> = [
  { icon: siGitlab as SimpleIcon, label: "GitLab", desc: "Installation & configuration" },
  { icon: siMysql as SimpleIcon, label: "MySQL", desc: "Installation / migration" },
  { icon: siPostgresql as SimpleIcon, label: "PostgreSQL", desc: "Installation / migration" },
  { icon: siMongodb as SimpleIcon, label: "MongoDB", desc: "Installation / migration" },
  { icon: siProxmox as SimpleIcon, label: "Proxmox", desc: "Cluster & virtualisation" },
];

const solutions: Array<{
  id: string;
  badge: string;
  title: string;
  punch: string;
  description: string;
  points: string[];
  image: string;
  alt: string;
  icon: React.ComponentType<{ className?: string }>;
  logos: LogoItem[];
}> = [
  {
    id: "nextcloud",
    badge: "Cloud privé",
    title: "Nextcloud + OnlyOffice",
    punch: "Votre Google Drive, mais chez vous.",
    description:
      "Partagez vos fichiers, collaborez sur vos documents et travaillez en équipe depuis n’importe où — sans abonnement par utilisateur et sans exposer vos données à l’étranger.",
    points: [
      "Stockage et partage sécurisés",
      "Édition de documents en ligne (Word, Excel, PDF)",
      "Accès mobile et ordinateur",
      "Comptes et droits par équipe",
    ],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    alt: "Équipe collaborant sur des documents en ligne",
    icon: Cloud,
    logos: [
      { icon: siNextcloud as SimpleIcon, label: "Nextcloud" },
      { icon: siOnlyoffice as SimpleIcon, label: "OnlyOffice" },
    ],
  },
  {
    id: "mail",
    badge: "Messagerie pro",
    title: "Serveur de messagerie d’entreprise",
    punch: "Des e-mails @votre-entreprise.bf, professionnels et crédibles.",
    description:
      "Nous déployons votre messagerie professionnelle (Mailcow / Zimbra) avec antispam, antivirus, webmail et accès mobile. Vous gardez le contrôle total de vos échanges.",
    points: [
      "Adresses @votre-domaine.bf",
      "Antispam et antivirus",
      "Webmail + mobile (IMAP/SMTP)",
      "Calendriers et contacts synchronisés",
    ],
    image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?q=80&w=1200&auto=format&fit=crop",
    alt: "Messagerie e-mail professionnelle",
    icon: Mail,
    logos: [
      { label: "Mailcow" },
      { label: "Zimbra" },
    ],
  },
  {
    id: "backup",
    badge: "Sauvegarde & supervision",
    title: "Sauvegardes chiffrées + supervision 24/7",
    punch: "Une panne arrive. Vos données, elles, restent.",
    description:
      "Nous mettons en place des sauvegardes automatiques chiffrées et une supervision qui vous alerte avant qu’un incident ne bloque votre activité.",
    points: [
      "Sauvegardes automatiques et chiffrées",
      "Tests de restauration",
      "Alertes en cas d’incident",
      "Surveillance des serveurs 24/7",
    ],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
    alt: "Serveurs surveillés et sauvegardés",
    icon: ShieldCheck,
    logos: [
      { label: "Restic" },
      { label: "Zabbix" },
      { label: "Grafana" },
    ],
  },
  {
    id: "wordpress",
    badge: "Site web",
    title: "Site WordPress sécurisé & maintenu",
    punch: "Un site rapide, professionnel, qui inspire confiance.",
    description:
      "Nous créons ou reprenons votre site WordPress, le sécurisons, l’hébergeons et le maintenons. Vous vous concentrez sur votre activité, on s’occupe du reste.",
    points: [
      "Design professionnel adapté mobile",
      "Hébergement + HTTPS + sauvegardes",
      "Protection contre les attaques",
      "Mises à jour et maintenance",
    ],
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1200&auto=format&fit=crop",
    alt: "Création de site web professionnel",
    icon: Globe,
    logos: [
      { icon: siWordpress as SimpleIcon, label: "WordPress" },
    ],
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="relative py-20 md:py-28 bg-surface/20 border-y border-border/50">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Nos solutions</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-text md:text-5xl">
            Des solutions concrètes pour protéger et faire grandir votre activité
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Pas de blabla. On installe des outils open source fiables, on les sécurise, et on les maintient pour vous.
            <span className="text-text font-medium"> Vous gardez le contrôle.</span>
          </p>
        </Reveal>

        <div className="mt-14 space-y-8 md:mt-20 md:space-y-10">
          {solutions.map((s, index) => {
            const Icon = s.icon;
            const reversed = index % 2 === 1;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45 }}
                className="grid overflow-hidden rounded-2xl border border-border bg-surface lg:grid-cols-2"
              >
                <div className={`relative min-h-[260px] lg:min-h-full ${reversed ? "lg:order-2" : ""}`}>
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-black/60" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-[#0E1524]/90 px-3 py-1.5 text-xs font-semibold text-accent backdrop-blur">
                    <Icon className="h-4 w-4" />
                    {s.badge}
                  </div>
                </div>

                <div className={`p-7 md:p-10 ${reversed ? "lg:order-1" : ""}`}>
                  <p className="text-sm font-medium text-emerald-400">{s.punch}</p>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-text md:text-3xl">
                    {s.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.logos.map((logo) => (
                      <BrandLogo key={logo.label} icon={logo.icon} label={logo.label} />
                    ))}
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-muted">{s.description}</p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {s.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-text/90">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Button asChild variant="shimmer" size="lg" className="gap-2">
                      <Link href={site.contact.whatsappLink} target="_blank" rel="noopener noreferrer">
                        Demander cette solution <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <span className="text-xs text-muted">Devis gratuit • Réponse sous 48 h</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Autres solutions */}
        <div className="mt-14 rounded-2xl border border-border bg-surface/60 p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Sur demande</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-text">Et bien plus encore.</h3>
              <p className="mt-2 max-w-2xl text-sm md:text-base text-muted">Votre besoin n'est pas dans la liste ? On déploie aussi ces outils, configurés et sécurisés pour votre équipe.</p>
            </div>
            <p className="text-xs text-muted/80 shrink-0">Installation • Sécurisation • Formation</p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {moreSolutions.map((item) => (
              <div key={item.label} className="group flex items-center gap-3 rounded-xl border border-border/60 bg-bg/40 px-4 py-4 transition-all hover:border-accent/40 hover:bg-accent/5 hover:-translate-y-0.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-black/5">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" style={{ fill: `#${item.icon.hex}` }} aria-hidden="true">
                    <path d={item.icon.path} />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-text">{item.label}</p>
                  <p className="text-[11px] text-muted leading-snug mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bandeau d'appel */}
        <div className="mt-8 rounded-2xl border border-accent/25 bg-gradient-to-r from-accent/10 via-transparent to-emerald-500/5 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="font-display text-xl font-bold text-text md:text-2xl">Vous avez un besoin spécifique ?</p>
            <p className="mt-2 text-muted">GLPI, Odoo, audit sécurité, migration… on vous conseille la bonne solution.</p>
          </div>
          <Button asChild variant="outline" size="lg" className="border-accent/40 hover:bg-accent/10">
            <Link href="#contact">Parler de mon projet</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
