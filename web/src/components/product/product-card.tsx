import { Link } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import { Star, Leaf, ArrowRight } from "lucide-react";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/lib/data/products";
import { BottleVisual } from "./bottle-visual";

const TONE_BY_CONCERN: Record<string, "primary" | "secondary" | "accent"> = {
  "premature-ejaculation": "primary",
  "erectile-dysfunction": "secondary",
  "low-stamina": "accent",
  testosterone: "accent",
};

export function ProductCard({ product }: { product: Product }) {
  const start = Math.min(...product.packs.map((p) => p.price));
  const tone = TONE_BY_CONCERN[product.concern] ?? "primary";
  return (
    <Link
      href={`/men/${product.concern}/${product.slug}` as never}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-neutral-0 lift-on-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary-300"
    >
      <BottleVisual name={product.name} tone={tone} className="aspect-[4/3] w-full" />

      <div className="flex flex-1 flex-col gap-3 p-4">
        <Badge variant="ayush" className="self-start">
          <Leaf className="h-3 w-3" /> AYUSH licensed
        </Badge>

        <div>
          <h3 className="text-h4 text-neutral-900">{product.name}</h3>
          <p className="mt-1 text-sm text-neutral-700">{product.oneLiner}</p>
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-neutral-100 pt-3">
          <div>
            <p className="text-overline uppercase tracking-[0.06em] text-neutral-500">
              {product.concernLabel}
            </p>
            <p className="mt-0.5 text-h5 text-neutral-900">From {formatINR(start)}</p>
          </div>
          <div className="flex items-center gap-1 text-sm text-neutral-700">
            <Star className="h-4 w-4 fill-accent-500 text-accent-500" aria-hidden />
            <span className="font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-neutral-500">·</span>
            <span className="text-xs text-neutral-500">{product.reviewCount.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 group-hover:gap-2 transition-all">
          View details <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
