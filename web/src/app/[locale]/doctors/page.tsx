import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DoctorCard } from "@/components/site/doctor-card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { DOCTORS } from "@/lib/data/doctors";

export const metadata: Metadata = {
  title: "Our doctors",
  description: "Every doctor on our panel is on the National Medical Commission roll. Reg. number on every profile.",
  alternates: { canonical: "/doctors" },
};

export default async function DoctorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="container-page py-10 md:py-16">
      <h1 className="text-h1">Real doctors. Verifiable.</h1>
      <p className="mt-3 max-w-prose text-body-lg text-neutral-700">
        Every doctor on our panel is on the National Medical Commission roll. Each profile shows their registration number, qualifications, languages, and bio. The first consult is free.
      </p>
      <div className="mt-6">
        <Button asChild variant="primary" size="lg">
          <Link href="/consult">Book a free consult</Link>
        </Button>
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {DOCTORS.map((d) => (
          <li key={d.id}>
            <DoctorCard doctor={d} large />
          </li>
        ))}
      </ul>
    </div>
  );
}
