"use client";

import { useState } from "react";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const cartCount = useCart((s) => s.count());
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-surface-page/95 backdrop-blur supports-[backdrop-filter]:bg-surface-page/85">
      <div className="container-page flex h-[64px] items-center gap-4 md:h-[72px]">
        <Link href="/" className="flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight text-neutral-900">
          <span aria-hidden className="logo-mark grid h-9 w-9 place-items-center rounded-xl text-base font-bold text-neutral-50">
            S
          </span>
          <span className="hidden md:inline">Sexuloon</span>
        </Link>

        <nav aria-label="Primary" className="ml-2 hidden md:flex items-center gap-1">
          <Link href="/quiz" className="rounded-full bg-primary-600 px-4 py-1.5 text-sm font-semibold text-neutral-50 hover:bg-primary-700">
            {t("takeAssessment")}
          </Link>
          <Link href="/men/premature-ejaculation" className="px-3 py-2 text-sm font-medium text-neutral-700 hover:text-primary-700">
            {t("shop")}
          </Link>
          <Link href="/doctors" className="px-3 py-2 text-sm font-medium text-neutral-700 hover:text-primary-700">
            {t("doctors")}
          </Link>
          <Link href="/learn" className="px-3 py-2 text-sm font-medium text-neutral-700 hover:text-primary-700">
            {t("learn")}
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Link
            href="/"
            locale={locale === "en" ? "hi" : "en"}
            className="hidden md:inline-block rounded-md px-2 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
            aria-label="Switch language"
          >
            {locale === "en" ? "हिं" : "EN"}
          </Link>
          <Button variant="icon" size="sm" aria-label={t("search")}>
            <Search className="h-5 w-5" />
          </Button>
          <Link
            href="/cart"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100"
            aria-label={t("cart")}
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-[16px] place-items-center rounded-full bg-secondary-500 px-1 text-[10px] font-bold text-neutral-50">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100"
            aria-label={t("account")}
          >
            <User className="h-5 w-5" />
          </Link>
          <Button
            variant="icon"
            size="sm"
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className={cn(
            "md:hidden border-t border-neutral-200 bg-surface-page",
            "animate-fadeIn"
          )}
        >
          <ul className="container-page flex flex-col gap-1 py-3">
            <li>
              <Link
                href="/quiz"
                onClick={() => setOpen(false)}
                className="block rounded-md bg-primary-600 px-4 py-3 text-base font-semibold text-neutral-50"
              >
                {t("takeAssessment")}
              </Link>
            </li>
            <li>
              <Link href="/men/premature-ejaculation" onClick={() => setOpen(false)} className="block rounded-md px-4 py-3 text-base font-medium text-neutral-800 hover:bg-neutral-100">
                {t("shop")}
              </Link>
            </li>
            <li>
              <Link href="/doctors" onClick={() => setOpen(false)} className="block rounded-md px-4 py-3 text-base font-medium text-neutral-800 hover:bg-neutral-100">
                {t("doctors")}
              </Link>
            </li>
            <li>
              <Link href="/learn" onClick={() => setOpen(false)} className="block rounded-md px-4 py-3 text-base font-medium text-neutral-800 hover:bg-neutral-100">
                {t("learn")}
              </Link>
            </li>
            <li>
              <Link href="/account" onClick={() => setOpen(false)} className="block rounded-md px-4 py-3 text-base font-medium text-neutral-800 hover:bg-neutral-100">
                {t("account")}
              </Link>
            </li>
            <li className="pt-2">
              <Link
                href="/"
                locale={locale === "en" ? "hi" : "en"}
                onClick={() => setOpen(false)}
                className="block rounded-md px-4 py-2 text-sm text-neutral-600"
              >
                {locale === "en" ? t("languageHindi") : t("languageEnglish")}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
