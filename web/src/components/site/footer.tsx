import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { SITE } from "@/lib/site";
import { ArrowRight, Leaf, FlaskConical, ShieldCheck } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="border-t border-neutral-200 bg-neutral-100 mt-12 md:mt-20">
      {/* CTA strip */}
      <div className="border-b border-neutral-200 bg-neutral-0">
        <div className="container-page flex flex-col items-start justify-between gap-5 py-8 md:flex-row md:items-center md:gap-8 md:py-10">
          <div className="max-w-md">
            <p className="eyebrow text-secondary-700">Begin</p>
            <h2 className="mt-2 text-h3 text-neutral-900">
              Doctor-built assessment, free in 4 minutes.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/quiz"
              className="inline-flex items-center gap-2 rounded-md bg-primary-600 px-5 py-3 text-sm font-semibold text-neutral-50 shadow-elev-1 transition-colors hover:bg-primary-700"
            >
              Take Free Assessment <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/consult"
              className="inline-flex items-center gap-2 rounded-md border border-primary-600 px-5 py-3 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50"
            >
              Talk to a Doctor
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page py-10 md:py-16">
        {/* Brand mark */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-2.5 font-heading text-xl font-semibold tracking-tight text-neutral-900">
            <span aria-hidden className="logo-mark grid h-9 w-9 place-items-center rounded-xl text-base font-bold text-neutral-50">
              S
            </span>
            Sexuloon
          </Link>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-700">
            <li className="inline-flex items-center gap-1.5"><Leaf className="h-3.5 w-3.5 text-primary-600" /> AYUSH licensed</li>
            <li className="inline-flex items-center gap-1.5"><FlaskConical className="h-3.5 w-3.5 text-primary-600" /> 3rd-party tested</li>
            <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary-600" /> DPDP-aligned</li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-5">
          <FooterCol title={t("shop")}>
            <FooterLink href="/men/premature-ejaculation">Premature Ejaculation</FooterLink>
            <FooterLink href="/men/erectile-dysfunction">Erectile Function</FooterLink>
            <FooterLink href="/men/low-stamina">Low Stamina</FooterLink>
            <FooterLink href="/men/testosterone">Testosterone</FooterLink>
          </FooterCol>
          <FooterCol title={t("learn")}>
            <FooterLink href="/learn">All articles</FooterLink>
            <FooterLink href="/learn/topic/stamina">Stamina</FooterLink>
            <FooterLink href="/learn/topic/erections">Erections</FooterLink>
            <FooterLink href="/learn/topic/lifestyle">Lifestyle</FooterLink>
          </FooterCol>
          <FooterCol title={t("help")}>
            <FooterLink href="/help">FAQ</FooterLink>
            <FooterLink href="/help/shipping">Shipping</FooterLink>
            <FooterLink href="/help/returns">Returns</FooterLink>
            <FooterLink href="/help/contact">Contact</FooterLink>
          </FooterCol>
          <FooterCol title={t("company")}>
            <FooterLink href="/about">About</FooterLink>
            <FooterLink href="/about/sourcing">Sourcing</FooterLink>
            <FooterLink href="/doctors">Doctors</FooterLink>
            <FooterLink href="/about/press">Press</FooterLink>
          </FooterCol>
          <FooterCol title={t("legal")}>
            <FooterLink href="/legal/terms">Terms</FooterLink>
            <FooterLink href="/legal/privacy">Privacy</FooterLink>
            <FooterLink href="/legal/dpdp">DPDP Notice</FooterLink>
            <FooterLink href="/legal/telemed">Telemed Consent</FooterLink>
            <FooterLink href="/legal/disclaimers">Disclaimers</FooterLink>
          </FooterCol>
        </div>

        <hr className="my-10 border-neutral-200" />

        <div className="grid gap-2 text-xs leading-relaxed text-neutral-600 md:grid-cols-2">
          <p>
            {t("grievance", {
              name: SITE.contact.grievanceOfficer.name,
              email: SITE.contact.grievanceOfficer.email,
              phone: SITE.contact.grievanceOfficer.phone,
            })}
          </p>
          <p>{t("dpo", { email: SITE.contact.dpo })}</p>
          <p>{t("ayush", { license: SITE.ayush.license, mfr: SITE.ayush.manufacturer })}</p>
          <p className="text-neutral-500">{t("disclaimer")}</p>
        </div>

        <p className="mt-8 border-t border-neutral-200 pt-6 text-xs text-neutral-500">
          {t("copyright", { year: new Date().getFullYear(), entity: SITE.legalEntity })}
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
        {title}
      </h3>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-neutral-700 transition-colors hover:text-primary-700"
      >
        {children}
      </Link>
    </li>
  );
}
