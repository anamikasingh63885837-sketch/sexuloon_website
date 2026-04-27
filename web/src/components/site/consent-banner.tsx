"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

type ConsentChoice = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  ts: number;
};

const KEY = "brand-consent-v1";

export function ConsentBanner() {
  const t = useTranslations("consent");
  const [open, setOpen] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
    setOpen(!existing);
  }, []);

  function save(choice: ConsentChoice) {
    window.localStorage.setItem(KEY, JSON.stringify(choice));
    window.dispatchEvent(new CustomEvent("brand-consent", { detail: choice }));
    setOpen(false);
    setShowPrefs(false);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label={t("title")}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-surface-page shadow-elev-4"
    >
      <div className="container-page py-4">
        {!showPrefs ? (
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
            <div className="flex-1">
              <p className="text-sm font-semibold text-neutral-900">{t("title")}</p>
              <p className="text-sm text-neutral-700">{t("body")}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setShowPrefs(true)}>
                {t("manage")}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => save({ essential: true, analytics: false, marketing: false, ts: Date.now() })}
              >
                {t("reject")}
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => save({ essential: true, analytics: true, marketing: true, ts: Date.now() })}
              >
                {t("accept")}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-neutral-900">{t("preferencesTitle")}</p>
            <div className="space-y-2 rounded-md bg-neutral-50 p-3">
              <ConsentRow label={t("essential")} checked disabled />
              <ConsentRow
                label={t("analytics")}
                checked={analytics}
                onChange={setAnalytics}
              />
              <ConsentRow label={t("marketing")} checked={marketing} onChange={setMarketing} />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setShowPrefs(false)}>
                Back
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => save({ essential: true, analytics, marketing, ts: Date.now() })}
              >
                {t("save")}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ConsentRow({
  label,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  checked: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label className="flex items-center justify-between gap-3 text-sm text-neutral-800">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="h-5 w-5 rounded-sm border-neutral-400 text-primary-600 focus:ring-primary-300"
      />
    </label>
  );
}
