"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { DiscreetBanner } from "@/components/site/discreet-banner";
import { useCart } from "@/store/cart";
import { formatINR } from "@/lib/utils";
import { Trash2, Lock } from "lucide-react";
import { SITE } from "@/lib/site";

export function CartView() {
  const t = useTranslations("cart");
  const tCheckout = useTranslations("checkout");
  const { lines, setQty, remove, subtotal } = useCart();

  if (lines.length === 0) {
    return (
      <div className="container-page py-12">
        <h1 className="text-h2 text-neutral-900">{t("title")}</h1>
        <div className="mt-6 max-w-2xl rounded-lg bg-neutral-100 p-6">
          <p className="text-body-lg text-neutral-800">{t("empty")}</p>
          <p className="mt-2 text-body-md text-neutral-700">{t("emptyHelp")}</p>
          <div className="mt-4">
            <Button asChild variant="primary" size="lg">
              <Link href="/quiz">Take Free Assessment</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const sub = subtotal();

  return (
    <div className="container-page py-10">
      <h1 className="text-h2 text-neutral-900">{t("title")}</h1>

      <div className="mt-6 grid gap-6 md:grid-cols-[2fr_1fr]">
        <ul className="space-y-3">
          {lines.map((l) => (
            <li
              key={`${l.productSlug}-${l.packId}`}
              className="flex items-start gap-3 rounded-md bg-neutral-100 p-3"
            >
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-md bg-neutral-0 font-heading font-bold text-primary-600">
                {l.productName.slice(0, 1)}
              </div>
              <div className="flex-1">
                <h2 className="text-base font-semibold text-neutral-900">
                  {l.productName} · {l.packDays}-day pack
                </h2>
                <p className="text-sm text-neutral-700">{formatINR(l.unitPrice)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <label htmlFor={`qty-${l.productSlug}-${l.packId}`} className="sr-only">
                    {t("qty")}
                  </label>
                  <div className="inline-flex items-center rounded-sm border border-neutral-300 bg-neutral-0">
                    <button
                      type="button"
                      onClick={() => setQty(l.productSlug, l.packId, l.qty - 1)}
                      className="h-8 w-8 text-neutral-700 hover:bg-neutral-100"
                      aria-label="Decrease"
                    >
                      −
                    </button>
                    <span
                      id={`qty-${l.productSlug}-${l.packId}`}
                      className="w-8 text-center text-sm font-semibold"
                    >
                      {l.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(l.productSlug, l.packId, l.qty + 1)}
                      className="h-8 w-8 text-neutral-700 hover:bg-neutral-100"
                      aria-label="Increase"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(l.productSlug, l.packId)}
                    className="inline-flex items-center gap-1 rounded-sm px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-200"
                    aria-label={t("remove")}
                  >
                    <Trash2 className="h-3.5 w-3.5" /> {t("remove")}
                  </button>
                </div>
              </div>
              <p className="text-base font-semibold text-neutral-900">
                {formatINR(l.unitPrice * l.qty)}
              </p>
            </li>
          ))}
        </ul>

        <aside className="space-y-3 md:sticky md:top-24">
          <DiscreetBanner />
          <div className="rounded-lg bg-neutral-0 p-4 shadow-elev-1">
            <dl className="space-y-2 text-sm">
              <Row label={t("subtotal")} value={formatINR(sub)} />
              <Row label={t("shipping")} value={t("free")} />
              <hr className="my-2 border-neutral-200" />
              <Row label={t("total")} value={formatINR(sub)} bold />
            </dl>
            <Button asChild variant="primary" size="lg" block className="mt-4">
              <Link href="/checkout">{t("checkout")}</Link>
            </Button>
            <p className="mt-3 flex items-center gap-1 text-xs text-neutral-600">
              <Lock className="h-3 w-3" /> {tCheckout("secure")}
            </p>
          </div>
          <p className="rounded-md bg-neutral-100 p-3 text-xs text-neutral-600">
            {SITE.policy.moneyBackDays}-day money-back · AYUSH licensed · COA on PDP
          </p>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <dt className={bold ? "font-semibold text-neutral-900" : "text-neutral-700"}>{label}</dt>
      <dd className={bold ? "font-semibold text-neutral-900" : "text-neutral-800"}>{value}</dd>
    </div>
  );
}
