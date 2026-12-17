"use client";

import {
  siNextcloud,
  siOwncloud,
  siOnlyoffice,
  siOdoo,
  siErpnext,
  siKeycloak,
  siProxmox,
  siDocker,
  siKubernetes,
  siWordpress,
  siGrafana,
  siMattermost,
  siNginx,
  siLinux,
} from "simple-icons";
import { Marquee } from "@/components/magicui/marquee";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

type SimpleIcon = { title: string; path: string; hex: string; slug?: string };

const ICON_MAP: Record<string, SimpleIcon | undefined> = {
  Nextcloud: siNextcloud as SimpleIcon,
  ownCloud: siOwncloud as SimpleIcon,
  OnlyOffice: siOnlyoffice as SimpleIcon,
  Odoo: siOdoo as SimpleIcon,
  ERPNext: siErpnext as SimpleIcon,
  Keycloak: siKeycloak as SimpleIcon,
  Proxmox: siProxmox as SimpleIcon,
  Docker: siDocker as SimpleIcon,
  Kubernetes: siKubernetes as SimpleIcon,
  WordPress: siWordpress as SimpleIcon,
  Grafana: siGrafana as SimpleIcon,
  Mattermost: siMattermost as SimpleIcon,
  Nginx: siNginx as SimpleIcon,
  Linux: siLinux as SimpleIcon,
};

// Couleurs de secours pour les technos sans icône simple-icons
const FALLBACK_COLORS: Record<string, string> = {
  Mailcow: "#0EA5E9",
  Zimbra: "#2A5DB0",
  GLPI: "#F29200",
  Wazuh: "#3A86FF",
  Zabbix: "#D40000",
  Restic: "#00A9E0",
};

function TechLogo({ name }: { name: string }) {
  const icon = ICON_MAP[name];
  const fallback = FALLBACK_COLORS[name] || "#D4A017";

  return (
    <div
      className={cn(
        "group flex h-12 min-w-[150px] items-center gap-3 rounded-xl border border-border/60 bg-[#0B1220]/80 px-4 py-2 backdrop-blur transition-all hover:border-accent/40 hover:bg-accent/5",
      )}
      title={name}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/5">
        {icon ? (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            style={{ fill: `#${icon.hex}` }}
            aria-hidden="true"
          >
            <path d={icon.path} />
          </svg>
        ) : (
          <span
            className="text-xs font-bold"
            style={{ color: fallback }}
          >
            {name.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>
      <span className="whitespace-nowrap text-sm font-medium text-text/90">{name}</span>
    </div>
  );
}

export function Technologies() {
  const items = site.technologies.map((tech) => <TechLogo key={tech} name={tech} />);

  return (
    <section id="technologies" className="border-y border-border/50 bg-surface/30 py-14 md:py-18">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Stack technique</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-text md:text-4xl">
              Technologies déployées & maîtrisées
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-muted md:text-right">
            Des outils open source éprouvés, déployés et sécurisés pour vos besoins métiers.
          </p>
        </div>

        <div className="space-y-4">
          <Marquee items={items} direction="left" speed={28} />
          <Marquee items={items} direction="right" speed={32} />
        </div>
      </div>
    </section>
  );
}
