import { Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE } from "@/lib/site";

export function DiscreetBanner({ compact }: { compact?: boolean }) {
  const t = useTranslations("discreet");
  return (
    <div
      role="note"
      aria-label="Discreet packaging"
      className="flex items-start gap-2 rounded-md bg-primary-100 p-3 text-primary-800"
    >
      <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <div className="text-sm">
        <strong className="font-semibold">{t("title")}</strong>{" "}
        {!compact && <span className="text-primary-800/90">{t("body", { descriptor: SITE.bankDescriptor })}</span>}
      </div>
    </div>
  );
}
