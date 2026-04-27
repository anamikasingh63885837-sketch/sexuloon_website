import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { BuyBox } from "@/components/product/buy-box";
import { BottleVisual } from "@/components/product/bottle-visual";
import { DiscreetBanner } from "@/components/site/discreet-banner";
import { PRODUCTS, getProductBySlug } from "@/lib/data/products";
import { SITE } from "@/lib/site";
import { Star, ChevronRight, ShieldCheck, Leaf } from "lucide-react";
import { productJsonLd, faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ concern: p.concern, product: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; product: string }>;
}): Promise<Metadata> {
  const { locale, product } = await params;
  const p = getProductBySlug(product);
  if (!p) return {};
  setRequestLocale(locale);
  return {
    title: `${p.name} — ${p.oneLiner}`,
    description: p.longBlurb,
    alternates: { canonical: `/men/${p.concern}/${p.slug}` },
  };
}

export default async function PDP({
  params,
}: {
  params: Promise<{ locale: string; concern: string; product: string }>;
}) {
  const { locale, concern, product } = await params;
  setRequestLocale(locale);
  const p = getProductBySlug(product);
  if (!p || p.concern !== concern) notFound();

  const t = await getTranslations("pdp");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            productJsonLd(p),
            faqJsonLd(p.faqs),
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: p.concernLabel, url: `/men/${p.concern}` },
              { name: p.name, url: `/men/${p.concern}/${p.slug}` },
            ]),
          ]),
        }}
      />

      <nav aria-label="Breadcrumb" className="container-page py-4">
        <ol className="flex flex-wrap items-center gap-1 text-xs text-neutral-600">
          <li>
            <Link href="/" className="hover:text-primary-700 hover:underline">
              Home
            </Link>
          </li>
          <ChevronRight className="h-3 w-3 text-neutral-400" aria-hidden />
          <li>
            <Link href={`/men/${p.concern}` as never} className="hover:text-primary-700 hover:underline">
              {p.concernLabel}
            </Link>
          </li>
          <ChevronRight className="h-3 w-3 text-neutral-400" aria-hidden />
          <li className="font-medium text-neutral-900">{p.name}</li>
        </ol>
      </nav>

      <section className="container-page pb-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[3fr_2fr]">
          <div className="order-1">
            <BottleVisual
              name={p.name}
              tone={
                p.concern === "premature-ejaculation"
                  ? "primary"
                  : p.concern === "erectile-dysfunction"
                  ? "secondary"
                  : "accent"
              }
              size="hero"
              className="aspect-square w-full overflow-hidden rounded-2xl border border-neutral-200"
            />
            <ul className="mt-3 grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <li
                  key={i}
                  className="aspect-square rounded-lg border border-neutral-200 bg-neutral-100"
                  aria-hidden
                />
              ))}
            </ul>
          </div>

          <div className="order-2 space-y-4">
            <Badge variant="ayush">
              <Leaf className="h-3 w-3" /> {t("ayushChip")} · Lic. {SITE.ayush.license}
            </Badge>
            <h1 className="text-h1 text-neutral-900">{p.name}</h1>
            <p className="text-body-lg text-neutral-700">{p.oneLiner}</p>

            <div className="flex items-center gap-2 text-sm text-neutral-700">
              <span className="flex items-center gap-0.5" aria-label={`Rating ${p.rating}`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < Math.round(p.rating)
                        ? "h-4 w-4 fill-accent-500 text-accent-500"
                        : "h-4 w-4 text-neutral-300"
                    }
                    aria-hidden
                  />
                ))}
              </span>
              <span>
                {p.rating.toFixed(1)} · {p.reviewCount.toLocaleString("en-IN")} {t("reviewsTitle")}
              </span>
            </div>

            <p className="rounded-md bg-primary-50 p-3 text-sm text-primary-800">
              <ShieldCheck className="mr-1 inline h-4 w-4 align-text-bottom" aria-hidden />
              {p.panelLine}
            </p>

            <BuyBox product={p} />
          </div>
        </div>
      </section>

      <section className="container-page section-pad">
        <h2 className="text-h2 text-neutral-900">{t("benefitsTitle")}</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {p.benefits.map((b) => (
            <li key={b} className="rounded-md bg-neutral-100 p-3 text-body-md text-neutral-800">
              {b}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page section-pad">
        <h2 className="text-h2 text-neutral-900">{t("ingredientsTitle")}</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-0">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-100 text-xs uppercase tracking-[0.06em] text-neutral-700">
              <tr>
                <th className="px-4 py-3">Ingredient</th>
                <th className="px-4 py-3">Per dose</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3">Tested for</th>
              </tr>
            </thead>
            <tbody>
              {p.ingredients.map((i) => (
                <tr key={i.name} className="border-t border-neutral-200">
                  <td className="px-4 py-3 font-medium text-neutral-900">{i.name}</td>
                  <td className="px-4 py-3 font-mono">{i.amountMg} mg</td>
                  <td className="px-4 py-3 text-neutral-700">{i.source}</td>
                  <td className="px-4 py-3 text-neutral-700">{i.testedFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href="#"
          className="mt-3 inline-block text-sm font-semibold text-primary-700 hover:underline"
        >
          {t("viewCoa")} →
        </a>
      </section>

      <section className="container-page section-pad">
        <h2 className="text-h2 text-neutral-900">{t("howItWorksTitle")}</h2>
        <p className="mt-4 max-w-prose text-body-md text-neutral-700">{p.mechanism}</p>
      </section>

      <section className="container-page section-pad">
        <h2 className="text-h2 text-neutral-900">{t("timelineTitle")}</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-0">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-100 text-xs uppercase tracking-[0.06em] text-neutral-700">
              <tr>
                <th className="px-4 py-3">Phase</th>
                <th className="px-4 py-3">Weeks</th>
                <th className="px-4 py-3">What happens</th>
              </tr>
            </thead>
            <tbody>
              {p.timeline.map((row) => (
                <tr key={row.phase} className="border-t border-neutral-200">
                  <td className="px-4 py-3 font-medium text-neutral-900">{row.phase}</td>
                  <td className="px-4 py-3 font-mono">{row.weeks}</td>
                  <td className="px-4 py-3 text-neutral-700">{row.body}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container-page section-pad">
        <h2 className="text-h2 text-neutral-900">{t("faqsTitle")}</h2>
        <Accordion type="single" collapsible className="mt-4 rounded-lg border border-neutral-200 bg-neutral-0 px-4">
          {p.faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="container-page section-pad">
        <h2 className="text-h2 text-neutral-900">{t("reviewsTitle")}</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {p.reviews.map((r, i) => (
            <li key={i} className="rounded-lg bg-neutral-100 p-3">
              <Badge variant="verified" className="mb-2">
                <ShieldCheck className="h-3 w-3" /> Verified buyer
              </Badge>
              <blockquote className="italic text-neutral-800">“{r.body}”</blockquote>
              <p className="mt-2 text-xs text-neutral-600">
                {r.name} · {r.city} · {r.age} · Week {r.weeks}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page section-pad">
        <h2 className="text-h2 text-neutral-900">{t("doctorQuoteTitle")}</h2>
        <article className="mt-4 max-w-3xl rounded-lg border border-neutral-200 bg-neutral-0 p-5">
          <blockquote className="text-body-lg italic text-neutral-800">“{p.doctor.quote}”</blockquote>
          <p className="mt-2 text-sm text-neutral-700">{p.doctor.name}</p>
          <p className="text-xs text-neutral-600">{p.doctor.qualifications}</p>
          <p className="font-mono text-xs text-neutral-500">Reg. {p.doctor.regNumber}</p>
        </article>
      </section>

      <section className="container-page pb-12">
        <DiscreetBanner />
      </section>

      <section className="container-page pb-16">
        <p className="rounded-md bg-neutral-100 p-3 text-xs leading-relaxed text-neutral-600">
          {t("complianceFooter", { license: SITE.ayush.license, mfr: SITE.ayush.manufacturer })}
        </p>
      </section>
    </>
  );
}
