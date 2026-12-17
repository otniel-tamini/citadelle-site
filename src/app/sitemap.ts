import { MetadataRoute } from "next";
import { site } from "@/config/site";

const baseUrl = site.seo.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/#services",
    "/#packs",
    "/#methode",
    "/#expertise",
    "/#faq",
    "/#contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  return [...routes];
}
