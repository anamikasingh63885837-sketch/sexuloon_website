import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ARTICLES } from "@/lib/data/learn";
import { articleJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/learn/${slug}` },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(a)) }}
      />
      <article className="container-page max-w-editorial py-10 md:py-16">
        <Badge variant="info" className="mb-3">{a.topic}</Badge>
        <h1 className="text-h1 text-balance">{a.title}</h1>
        <div className="mt-3 text-sm text-neutral-600">
          Reviewed by <strong className="text-neutral-800">{a.reviewedBy.name}</strong>
          {" "}· Reg. <span className="font-mono">{a.reviewedBy.reg}</span>
          {" "}· {a.readTime} min · Last reviewed {a.publishedISO}
        </div>

        <div className="prose prose-neutral mt-8 max-w-none text-neutral-800">
          <p className="text-body-lg">{a.excerpt}</p>
          <h2>What we know</h2>
          <p>
            This is a placeholder article body. The published article would walk through the topic in
            plain language, cite sources inline, and end with a doctor-reviewed callout.
          </p>
          <h2>What we don't know</h2>
          <p>
            We are upfront where evidence is thin. We don't paper over uncertainty with confident claims.
          </p>
          <h2>What helps</h2>
          <p>If you'd like a doctor's take on your specific situation, the first consult is free.</p>
        </div>

        <div className="mt-10 rounded-lg bg-primary-50 p-5">
          <h3 className="text-h5">Talk to a doctor</h3>
          <p className="mt-1 text-sm text-neutral-700">
            Free, anonymous, 15 minutes. They'll tell you what helps — including, sometimes, that we're not the right fit.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="primary" size="md">
              <Link href="/consult">Book free consult</Link>
            </Button>
            <Button asChild variant="ghost" size="md">
              <Link href="/quiz">Take Assessment</Link>
            </Button>
          </div>
        </div>
      </article>
    </>
  );
}
