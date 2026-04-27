"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RadioCardGroup, RadioCard } from "@/components/ui/radio-card";
import { useRouter, Link } from "@/i18n/routing";
import { useCart } from "@/store/cart";
import { formatINR, perDay } from "@/lib/utils";
import { Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE } from "@/lib/site";
import { track } from "@/components/site/analytics";
import type { Product } from "@/lib/data/products";

export function BuyBox({ product }: { product: Product }) {
  const t = useTranslations("pdp");
  const tCart = useTranslations("nav");
  const router = useRouter();
  const add = useCart((s) => s.add);
  const [packId, setPackId] = useState(product.packs[1]?.id ?? product.packs[0].id);
  const [showSticky, setShowSticky] = useState(false);

  const pack = product.packs.find((p) => p.id === packId) ?? product.packs[0];

  useEffect(() => {
    function onScroll() {
      setShowSticky(window.scrollY > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleAdd(then?: "checkout") {
    add({
      productSlug: product.slug,
      productName: product.name,
      packId: pack.id,
      packDays: pack.days,
      unitPrice: pack.price,
      qty: 1,
    });
    track("add_to_cart", {
      currency: "INR",
      value: pack.price,
      items: [{ item_id: `${product.slug}-${pack.id}`, item_name: product.name, price: pack.price }],
    });
    if (then === "checkout") router.push("/checkout");
    else router.push("/cart");
  }

  return (
    <>
      <div className="space-y-4">
        <div>
          <p className="text-sm font-semibold text-neutral-700">{t("pickPack")}</p>
          <RadioCardGroup
            value={packId}
            onValueChange={setPackId}
            className="mt-2 space-y-2"
            aria-label={t("pickPack")}
          >
            {product.packs.map((p) => (
              <RadioCard
                key={p.id}
                value={p.id}
                label={`${p.days}-day pack`}
                description={p.saveLabel ? t("save", { value: p.saveLabel.replace("Save ", "") }) : t("perDay", { value: perDay(p.price, p.days) })}
                trailing={<span className="font-semibold">{formatINR(p.price)}</span>}
              />
            ))}
          </RadioCardGroup>
        </div>

        <div className="flex flex-col gap-2">
          <Button variant="primary" size="lg" block onClick={() => handleAdd()}>
            {t("addToCart")} · {formatINR(pack.price)}
          </Button>
          <Button asChild variant="secondary" size="lg" block>
            <Link href="/consult">{t("talkFirst")}</Link>
          </Button>
        </div>

        <p className="flex items-center gap-2 text-sm text-neutral-700">
          <Lock className="h-4 w-4 text-primary-600" aria-hidden />
          Plain packaging · Bank statement: <span className="font-mono">{SITE.bankDescriptor}</span>
        </p>
      </div>

      {showSticky && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-neutral-200 bg-surface-page p-3 shadow-elev-3 md:hidden">
          <div className="flex items-center gap-2">
            <Button variant="primary" size="lg" block onClick={() => handleAdd()}>
              {t("stickyAdd")} · {formatINR(pack.price)}
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="/consult">{t("stickyTalk")}</Link>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
