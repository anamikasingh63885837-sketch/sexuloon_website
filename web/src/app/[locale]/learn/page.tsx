import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import { ARTICLES } from "@/lib/data/learn";

export const metadata: Metadata = {
  title: "Learn",
  description: "Doctor-reviewed articles on stamina, erections, ingredients, and lifestyle. No magazine fluff.",
  alternates: { canonical: "/learn" },
};

export default async function LearnIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="container-page py-10 md:py-16">
      <h1 className="text-h1">Learn</h1>
      <p className="mt-3 max-w-prose text-body-lg text-neutral-700">
        Doctor-reviewed articles. We cite when we claim. We say "we don't know" when we don't.
      </p>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/learn/${a.slug}` as never}
              className="group block h-full rounded-lg border border-neutral-200 bg-neutral-0 p-3 transition-all hover:-translate-y-0.5 hover:shadow-elev-2"
            >
              <Badge variant="info" className="mb-2">{a.topic}</Badge>
              <h2 className="text-h4 text-neutral-900 group-hover:underline">{a.title}</h2>
              <p className="mt-2 text-sm text-neutral-700">{a.excerpt}</p>
              <p className="mt-3 text-xs text-neutral-500">
                Reviewed by {a.reviewedBy.name} · Reg. {a.reviewedBy.reg} · {a.readTime} min
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
