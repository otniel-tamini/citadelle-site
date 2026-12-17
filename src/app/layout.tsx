"use strict";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { site } from "@/config/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.seo.url),
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/brand/favicon-256.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png" }],
  },
  title: {
    template: "%s — Citadelle",
    default: "Citadelle — Cloud privé, messagerie & sauvegardes open source au Burkina Faso",
  },
  description:
    "Citadelle déploie et sécurise vos solutions open source au Burkina Faso : Nextcloud + OnlyOffice, messagerie professionnelle, sauvegardes, WordPress, GitLab, bases de données et Proxmox. Vos données restent sous votre contrôle.",
  keywords: [...site.seo.keywords],
  authors: [{ name: `${site.founder.name} — Citadelle by Aurevia Group` }],
  openGraph: {
    siteName: site.seo.siteName,
    title: "Citadelle — Vos données, bien gardées.",
    description: site.seo.description,
    type: "website",
    locale: "fr_FR",
    url: site.seo.url,
    images: [{ url: site.seo.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Citadelle — Vos données, bien gardées.",
    description: site.seo.description,
    images: [site.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/**
 * JSON-LD LocalBusiness / ProfessionalService pour le référencement local.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.brand.name,
    alternateName: "Citadelle by Aurevia Group",
    description: site.seo.description,
    url: site.seo.url,
    telephone: site.contact.whatsapp,
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "",
      addressLocality: site.contact.city,
      addressRegion: "",
      postalCode: "",
      addressCountry: site.contact.country,
    },
    areaServed: {
      "@type": "City",
      name: site.contact.city,
    },
    serviceType: [
      "Déploiement open source",
      "Hébergement Nextcloud",
      "Sauvegarde serveur",
      "Sécurité informatique",
      "Maintenance informatique",
      "Messagerie professionnelle",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services Citadelle",
      itemOffered: site.services.map((s) => ({
        "@type": "Offer",
        name: s.title,
        description: s.description,
      })),
    },
    founder: {
      "@type": "Person",
      name: site.founder.name,
      jobTitle: site.founder.title,
      url: site.founder.linkedin,
    },
    parentOrganization: {
      "@type": "Organization",
      name: site.brand.parent,
      slogan: site.brand.parentSlogan,
    },
    sameAs: [site.founder.linkedin, site.contact.whatsappLink],
    priceRange: "À partir de [TODO] FCFA",
  };

  return (
    <html lang="fr" suppressHydrationWarning className={inter.className + " " + spaceGrotesk.className}>
      <body className="bg-bg text-text antialiased selection:bg-accent selection:text-surface overflow-x-hidden">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <script
            id="citadelle-json-ld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
