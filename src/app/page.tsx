"use client";

import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Technologies } from "@/components/sections/technologies";
import { OpenSource } from "@/components/sections/open-source";
import { Solutions } from "@/components/sections/solutions";
import { Services } from "@/components/sections/services";
import { Methode } from "@/components/sections/methode";
import { Expertise } from "@/components/sections/expertise";
import { Comparatif } from "@/components/sections/comparatif";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { WhatsAppFloat } from "@/components/sections/whatsapp-float";
import { ScrollToTop } from "@/components/magicui/scroll-to-top";

export default function Page() {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Barre de progression de scroll en haut de page */}
      <ScrollProgress />

      <Navbar />

      <main className="flex-grow">
        <Hero />
        <Technologies />
        <OpenSource />
        <Solutions />
        <Services />
        <Methode />
        <Expertise />
        <Comparatif />
        <FAQ />
        <Contact />
      </main>

      <Footer />

      {/* Bouton WhatsApp flottant */}
      <WhatsAppFloat />

      {/* Retour en haut */}
      <ScrollToTop />
    </div>
  );
}
