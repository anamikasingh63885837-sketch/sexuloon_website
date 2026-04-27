import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ConsultBooking } from "@/components/consult/consult-booking";
import { DOCTORS } from "@/lib/data/doctors";

export const metadata: Metadata = {
  title: "Free Doctor Consult",
  description: "Free 15-minute consult with a verified MD or BAMS. Video, voice, or text-chat. Hindi or English.",
  alternates: { canonical: "/consult" },
};

export default async function ConsultPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ConsultBooking doctors={DOCTORS} />;
}
