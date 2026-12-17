"use client";

import { Marquee } from "@/components/magicui/marquee";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

type Tech = { name: string; logo: string };

// Logos officiels (sites officiels / Wikimedia / GitHub officiel)
const TECH_LOGOS: Record<string, Tech> = {
  Nextcloud:  { name: "Nextcloud",  logo: "https://upload.wikimedia.org/wikipedia/commons/6/60/Nextcloud_Logo.svg" },
  ownCloud:   { name: "ownCloud",   logo: "https://upload.wikimedia.org/wikipedia/commons/b/b6/OwnCloud2-Logo.svg" },
  Mailcow:    { name: "Mailcow",    logo: "https://mailcow.email/images/cow_mailcow.svg" },
  Zimbra:     { name: "Zimbra",     logo: "https://www.zimbra.com/wp-content/uploads/2016/06/zimbra-logo-color-282.png" },
  GLPI:       { name: "GLPI",       logo: "https://raw.githubusercontent.com/glpi-project/glpi/main/public/pics/logos/logo-GLPI-250-black.png" },
  Odoo:       { name: "Odoo",       logo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Odoo_logo.svg" },
  ERPNext:    { name: "ERPNext",    logo: "https://erpnext.com/files/erpnext-logo-blue-v2.png" },
  Keycloak:   { name: "Keycloak",   logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Keycloak_Logo.png" },
  Proxmox:    { name: "Proxmox",    logo: "https://upload.wikimedia.org/wikipedia/commons/9/92/Logo_Proxmox.svg" },
  Docker:     { name: "Docker",     logo: "https://upload.wikimedia.org/wikipedia/commons/7/79/Docker_%28container_engine%29_logo.png" },
  Kubernetes: { name: "Kubernetes", logo: "https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg" },
  WordPress:  { name: "WordPress",  logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/WordPress_logo.svg" },
  Grafana:    { name: "Grafana",    logo: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Grafana_icon.svg" },
  Wazuh:      { name: "Wazuh",      logo: "https://avatars.githubusercontent.com/u/13752566?s=200&v=4" },
  Zabbix:     { name: "Zabbix",     logo: "https://assets.zabbix.com/img/logo/zabbix_logo_500x131.png" },
  Restic:     { name: "Restic",     logo: "https://restic.net/img/logo.png" },
  OnlyOffice: { name: "OnlyOffice", logo: "https://static-www.onlyoffice.com/images/logo_new.svg" },
  Mattermost: { name: "Mattermost", logo: "https://avatars.githubusercontent.com/u/9828093?s=200&v=4" },
  Nginx:      { name: "Nginx",      logo: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Nginx_logo.svg" },
  Linux:      { name: "Linux",      logo: "https://upload.wikimedia.org/wikipedia/commons/3/35/Tux.svg" },
};

function TechLogo({ name }: { name: string }) {
  const tech = TECH_LOGOS[name];

  return (
    <div
      className={cn(
        "group flex h-16 min-w-[180px] items-center gap-4 rounded-xl border border-border/60 bg-surface/80 px-4 py-2.5 backdrop-blur transition-all hover:border-accent/40 hover:bg-accent/5",
      )}
      title={name}
    >
      <div className="flex h-12 w-14 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm ring-1 ring-black/5">
        {tech?.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={tech.logo}
            alt={`Logo officiel ${name}`}
            className="h-full w-full object-contain"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className="text-xs font-bold text-accent">{name.slice(0, 2).toUpperCase()}</span>
        )}
      </div>
      <span className="whitespace-nowrap text-sm md:text-base font-medium text-text/90">{name}</span>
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

        <div>
          <Marquee items={items} direction="left" speed={32} />
        </div>
        <p className="mt-6 text-xs text-muted/70">Logos des marques respectives — utilisés à titre de référence technique.</p>
      </div>
    </section>
  );
}
