import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { DiscreetBanner } from "@/components/site/discreet-banner";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
};

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="container-page py-12">
      <Badge variant="verified" className="mb-3">
        <ShieldCheck className="h-3 w-3" /> Order confirmed
      </Badge>
      <h1 className="text-h1">Plain packaging on the way.</h1>
      <p className="mt-3 max-w-prose text-body-lg text-neutral-700">
        We'll send tracking on WhatsApp. Day-1 of your protocol comes with a 90-second 'how to take it' video. Day 14: free doctor follow-up.
      </p>

      <div className="mt-6 max-w-md">
        <DiscreetBanner />
      </div>

      <div className="mt-6 flex gap-2">
        <Button asChild variant="primary" size="lg">
          <Link href="/account">Account dashboard</Link>
        </Button>
        <Button asChild variant="ghost" size="lg">
          <Link href="/">Home</Link>
        </Button>
      </div>
    </div>
  );
}
