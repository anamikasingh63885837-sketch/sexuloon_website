import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock, ShieldCheck, FileDown, Trash2 } from "lucide-react";

export const metadata = {
  title: "Account",
  robots: { index: false, follow: false },
};

export default async function AccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="container-page py-10">
      <Badge variant="verified" className="mb-3">
        <ShieldCheck className="h-3 w-3" /> Anonymous-friendly account
      </Badge>
      <h1 className="text-h2">Hi there.</h1>
      <p className="mt-2 text-body-md text-neutral-700">
        This is the account dashboard scaffold. Real auth + order data are out of MVP scaffold scope.
      </p>

      <section className="mt-8 grid gap-3 md:grid-cols-2">
        <article className="rounded-lg bg-neutral-0 p-5 shadow-elev-1">
          <h2 className="text-h5">What happens next</h2>
          <p className="mt-1 text-sm text-neutral-700">
            Your free Day-21 doctor follow-up is ready to book whenever you'd like.
          </p>
          <div className="mt-3">
            <Button asChild variant="primary" size="md">
              <Link href="/consult">Book follow-up</Link>
            </Button>
          </div>
        </article>

        <article className="rounded-lg bg-primary-50 p-5">
          <h2 className="flex items-center gap-2 text-h5"><Lock className="h-5 w-5" /> Privacy & data</h2>
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            <li className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2"><FileDown className="h-4 w-4" /> Export my data</span>
              <Link href="#" className="text-primary-700 hover:underline">Request</Link>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2"><Trash2 className="h-4 w-4" /> Delete my account</span>
              <Link href="#" className="text-primary-700 hover:underline">Begin</Link>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>Manage consents</span>
              <Link href="#" className="text-primary-700 hover:underline">Open</Link>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}
