import { Leaf, FlaskConical, PackageOpen, RotateCcw, Stethoscope } from "lucide-react";
import { useTranslations } from "next-intl";

export function TrustStrip() {
  const t = useTranslations("trust");
  const items = [
    { Icon: Leaf, label: t("ayush") },
    { Icon: FlaskConical, label: t("tested") },
    { Icon: PackageOpen, label: t("plain") },
    { Icon: RotateCcw, label: t("cancel") },
    { Icon: Stethoscope, label: t("doctor") },
  ];
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-neutral-700">
      {items.map(({ Icon, label }, i) => (
        <li key={label} className="flex items-center gap-2 whitespace-nowrap">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-100 text-primary-700">
            <Icon className="h-3.5 w-3.5" aria-hidden />
          </span>
          <span className="font-medium text-neutral-800">{label}</span>
          {i < items.length - 1 && (
            <span aria-hidden className="ml-3 hidden h-1 w-1 rounded-full bg-neutral-300 lg:inline-block" />
          )}
        </li>
      ))}
    </ul>
  );
}
