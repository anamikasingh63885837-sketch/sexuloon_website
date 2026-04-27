import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { PRODUCTS } from "@/lib/data/products";

const CONCERN_COPY: Record<string, { h1: string; lead: string; faqs: { q: string; a: string }[] }> = {
  "premature-ejaculation": {
    h1: "Premature Ejaculation",
    lead: "PE affects roughly 1 in 3 Indian men at some point. It is common, treatable, and rarely a sign of anything more serious — but the right approach matters.",
    faqs: [
      { q: "Is PE a disease?", a: "No. PE is a common pattern, not a disease. Most cases respond to a 8-12 week protocol." },
      { q: "Will Ayurveda alone work?", a: "Often yes, paired with simple behavioural techniques and lifestyle adjustments. The free consult will tell you honestly." },
    ],
  },
  "erectile-dysfunction": {
    h1: "Erectile Function",
    lead: "Erection difficulties are a window into cardiovascular and metabolic health. We screen first.",
    faqs: [{ q: "Why screen for diabetes and BP?", a: "Because they are the most common, under-diagnosed drivers of ED in Indian men." }],
  },
  "low-stamina": { h1: "Low Stamina & Libido", lead: "Drive shifts with sleep, training, stress and age — sometimes all four at once. We sort what's lifestyle from what's not.", faqs: [] },
  testosterone: { h1: "Testosterone Support", lead: "Tej is not a hormone replacement. If your blood-test T levels are clinically low, you need an endocrinologist — not a supplement.", faqs: [] },
};

export function generateStaticParams() {
  return Object.keys(CONCERN_COPY).map((concern) => ({ concern }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ concern: string }>;
}): Promise<Metadata> {
  const { concern } = await params;
  const c = CONCERN_COPY[concern];
  if (!c) return {};
  return {
    title: c.h1,
    description: c.lead,
    alternates: { canonical: `/men/${concern}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; concern: string }>;
}) {
  const { locale, concern } = await params;
  setRequestLocale(locale);
  const meta = CONCERN_COPY[concern];
  if (!meta) notFound();
  const products = PRODUCTS.filter((p) => p.concern === concern);

  return (
    <>
      <section className="container-page py-10 md:py-16">
        <h1 className="text-h1 text-neutral-900">{meta.h1}</h1>
        <p className="mt-3 max-w-prose text-body-lg text-neutral-700">{meta.lead}</p>
        <div className="mt-5">
          <Button asChild variant="primary" size="lg">
            <Link href="/quiz">Take Free Assessment</Link>
          </Button>
        </div>
      </section>

      <section className="container-page section-pad">
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {meta.faqs.length > 0 && (
        <section className="container-page section-pad">
          <h2 className="text-h2 text-neutral-900">FAQs</h2>
          <Accordion type="single" collapsible className="mt-4 rounded-lg border border-neutral-200 bg-neutral-0 px-4">
            {meta.faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      )}
    </>
  );
}
