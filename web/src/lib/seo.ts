import { SITE } from "./site";
import type { Product, FAQ } from "./data/products";
import type { Article } from "./data/learn";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.brand,
    legalName: SITE.legalEntity,
    url: SITE.url,
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE.contact.careEmail,
      contactType: "customer support",
      areaServed: "IN",
    },
  };
}

export function productJsonLd(p: Product) {
  const lo = Math.min(...p.packs.map((x) => x.price));
  const hi = Math.max(...p.packs.map((x) => x.price));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.longBlurb,
    brand: { "@type": "Brand", name: SITE.brand },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: p.rating,
      reviewCount: p.reviewCount,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: lo,
      highPrice: hi,
      offerCount: p.packs.length,
      availability: "https://schema.org/InStock",
    },
  };
}

export function faqJsonLd(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.url}`,
    })),
  };
}

export function articleJsonLd(a: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.publishedISO,
    reviewedBy: {
      "@type": "Person",
      name: a.reviewedBy.name,
      identifier: a.reviewedBy.reg,
    },
    author: { "@type": "Organization", name: SITE.brand },
    inLanguage: "en-IN",
  };
}
