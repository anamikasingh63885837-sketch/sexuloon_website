import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/data/products";
import { ARTICLES } from "@/lib/data/learn";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const locales = ["en", "hi"] as const;
  const staticPaths = ["/", "/doctors", "/learn", "/about", "/help", "/legal/privacy", "/legal/terms"];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${base}/${locale}${path === "/" ? "" : path}`,
        changeFrequency: "weekly",
        priority: path === "/" ? 1 : 0.7,
      });
    }
    for (const p of PRODUCTS) {
      entries.push({
        url: `${base}/${locale}/men/${p.concern}/${p.slug}`,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
    for (const a of ARTICLES) {
      entries.push({
        url: `${base}/${locale}/learn/${a.slug}`,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
