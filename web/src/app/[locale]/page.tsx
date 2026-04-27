import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrustStrip } from "@/components/site/trust-strip";
import { ProductCard } from "@/components/product/product-card";
import { DoctorCard } from "@/components/site/doctor-card";
import { BotanicalAccent, ContourTopo } from "@/components/site/botanical";
import { PRODUCTS } from "@/lib/data/products";
import { DOCTORS } from "@/lib/data/doctors";
import { ARTICLES } from "@/lib/data/learn";
import { SITE } from "@/lib/site";
import { ArrowRight, ClipboardCheck, Stethoscope, Truck, Sparkles, ShieldCheck } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "hero" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: {
      canonical: "/",
      languages: { en: "/en", hi: "/hi" },
    },
    openGraph: {
      type: "website",
      title: t("title"),
      description: t("subtitle"),
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden hero-grad">
        <BotanicalAccent className="pointer-events-none absolute -right-24 -top-12 h-[560px] w-[560px] text-primary-600 opacity-[0.07] hidden md:block" />
        <ContourTopo className="pointer-events-none absolute inset-x-0 bottom-0 h-40 text-primary-600" />
        <div className="container-page relative py-12 md:py-20 lg:py-24">
          <div className="grid items-center gap-10 md:grid-cols-[3fr_2fr]">
            <div className="max-w-2xl">
              <Badge variant="ayush" className="mb-4">
                <Sparkles className="h-3 w-3" /> {t("hero.eyebrow")}
              </Badge>
              <h1 className="text-display text-balance text-neutral-900">{t("hero.title")}</h1>
              <p className="mt-5 max-w-2xl text-body-lg text-neutral-700">{t("hero.subtitle")}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="accent" size="xl" className="shadow-elev-2">
                  <Link href="/quiz">
                    {t("hero.primaryCta")} <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="xl">
                  <Link href="/consult">{t("hero.secondaryCta")}</Link>
                </Button>
              </div>
              <div className="mt-9 max-w-2xl">
                <TrustStrip />
              </div>
            </div>

            {/* Hero stat card */}
            <aside className="relative hidden md:block">
              <div className="relative rounded-2xl border border-neutral-200 bg-neutral-0/90 p-6 shadow-elev-3 backdrop-blur">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl surface-grad-primary text-primary-700">
                    <ShieldCheck className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-overline uppercase tracking-[0.06em] text-neutral-500">
                      Diagnostic-first
                    </p>
                    <p className="mt-1 text-h4 text-neutral-900">
                      4 minutes. <span className="text-primary-700">Free.</span>{" "}
                      <span className="text-secondary-600">Anonymous.</span>
                    </p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 divide-x divide-neutral-200 border-t border-neutral-200 pt-5 text-center">
                  <div>
                    <p className="font-mono text-h3 text-primary-700">12</p>
                    <p className="text-xs text-neutral-600">questions</p>
                  </div>
                  <div>
                    <p className="font-mono text-h3 text-secondary-600">0</p>
                    <p className="text-xs text-neutral-600">login required</p>
                  </div>
                  <div>
                    <p className="font-mono text-h3 text-accent-700">1:1</p>
                    <p className="text-xs text-neutral-600">doctor follow-up</p>
                  </div>
                </div>
                <Link
                  href="/quiz"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:gap-2 transition-all"
                >
                  Begin assessment <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-neutral-100 section-pad">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow text-secondary-700">How it works</p>
            <h2 className="mt-3 text-h2 text-neutral-900">{t("howItWorks.title")}</h2>
          </div>
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Step
              n={1}
              tone="primary"
              Icon={ClipboardCheck}
              title={t("howItWorks.step1Title")}
              body={t("howItWorks.step1Body")}
            />
            <Step
              n={2}
              tone="secondary"
              Icon={Stethoscope}
              title={t("howItWorks.step2Title")}
              body={t("howItWorks.step2Body")}
            />
            <Step
              n={3}
              tone="accent"
              Icon={Truck}
              title={t("howItWorks.step3Title")}
              body={t("howItWorks.step3Body", { descriptor: SITE.bankDescriptor })}
            />
          </ol>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section-pad">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="eyebrow text-primary-700">Featured</p>
              <h2 className="mt-3 text-h2 text-neutral-900">{t("featured.title")}</h2>
            </div>
            <Link
              href="/men/premature-ejaculation"
              className="hidden text-sm font-semibold text-primary-700 hover:underline md:inline"
            >
              {t("featured.viewAll")} →
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="bg-neutral-100 section-pad">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary-700">Our panel</p>
            <h2 className="mt-3 text-h2 text-neutral-900">{t("doctors.title")}</h2>
            <p className="mt-3 text-body-md text-neutral-700">{t("doctors.subtitle")}</p>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {DOCTORS.map((d) => (
              <DoctorCard key={d.id} doctor={d} />
            ))}
          </div>
          <div className="mt-6">
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:gap-2 transition-all"
            >
              {t("doctors.cta")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CONSULT CTA */}
      <section className="section-pad">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-2xl surface-grad-primary p-7 md:p-12">
            <BotanicalAccent className="pointer-events-none absolute -right-16 -top-10 h-[420px] w-[420px] text-primary-700 opacity-[0.10]" />
            <div className="relative grid gap-6 md:grid-cols-[2fr_1fr] md:items-center">
              <div>
                <Badge variant="ayush">Free · 15 minutes · Anonymous</Badge>
                <h2 className="mt-3 text-h2 text-neutral-900">{t("consult.title")}</h2>
                <p className="mt-3 max-w-xl text-body-md text-neutral-700">{t("consult.lead")}</p>
                <div className="mt-5">
                  <Button asChild variant="primary" size="lg">
                    <Link href="/consult">
                      {t("consult.cta")} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="rounded-2xl border border-primary-200 bg-neutral-0 p-5 shadow-elev-2">
                <p className="text-overline uppercase tracking-[0.06em] text-neutral-500">
                  From a panel doctor
                </p>
                <blockquote className="mt-2 text-body-md italic leading-relaxed text-neutral-800">
                  &ldquo;I&rsquo;d rather lose you to a competitor than be a brand that pretends to consult.&rdquo;
                </blockquote>
                <div className="mt-3 flex items-center gap-3 border-t border-neutral-200 pt-3">
                  <span
                    aria-hidden
                    className="grid h-9 w-9 place-items-center rounded-full font-heading text-sm font-bold text-neutral-50"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(31,72,66,1) 0%, rgba(54,126,107,1) 100%)",
                    }}
                  >
                    AM
                  </span>
                  <div className="text-xs">
                    <p className="font-semibold text-neutral-900">Dr. A. Mehta</p>
                    <p className="font-mono text-neutral-500">Reg. NMC-XXXXX-XXXXX</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEARN */}
      <section className="bg-neutral-100 section-pad">
        <div className="container-page">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow text-secondary-700">Learn</p>
              <h2 className="mt-3 text-h2 text-neutral-900">{t("learn.title")}</h2>
            </div>
            <Link
              href="/learn"
              className="hidden text-sm font-semibold text-primary-700 hover:underline md:inline"
            >
              {t("learn.viewAll")} →
            </Link>
          </div>
          <ul className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {ARTICLES.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/learn/${a.slug}` as never}
                  className="group block h-full rounded-xl border border-neutral-200 bg-neutral-0 p-4 lift-on-hover"
                >
                  <Badge variant="info" className="mb-3">
                    {a.topic}
                  </Badge>
                  <h3 className="text-h5 leading-snug text-neutral-900 group-hover:underline">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">{a.excerpt}</p>
                  <p className="mt-4 text-xs text-neutral-500">
                    Reviewed by {a.reviewedBy.name} · {a.readTime} min read
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

const STEP_TONES = {
  primary: { surface: "surface-grad-primary", icon: "text-primary-700", num: "text-primary-200" },
  secondary: { surface: "surface-grad-secondary", icon: "text-secondary-700", num: "text-secondary-200" },
  accent: { surface: "surface-grad-accent", icon: "text-accent-700", num: "text-accent-300" },
} as const;

function Step({
  n,
  Icon,
  title,
  body,
  tone,
}: {
  n: number;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  body: string;
  tone: keyof typeof STEP_TONES;
}) {
  const t = STEP_TONES[tone];
  return (
    <li className="relative overflow-hidden rounded-xl border border-neutral-200 bg-neutral-0 p-6 shadow-elev-1">
      <span
        aria-hidden
        className={`pointer-events-none absolute -right-2 -top-3 select-none font-heading text-[120px] leading-none font-bold ${t.num}`}
      >
        {n}
      </span>
      <div className={`relative grid h-12 w-12 place-items-center rounded-2xl ${t.surface} ${t.icon}`}>
        <Icon className="h-6 w-6" aria-hidden />
      </div>
      <h3 className="relative mt-5 text-h5 text-neutral-900">{title}</h3>
      <p className="relative mt-2 text-body-md text-neutral-700">{body}</p>
    </li>
  );
}
