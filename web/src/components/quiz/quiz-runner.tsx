"use client";

import { useMemo, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter, Link } from "@/i18n/routing";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, X, ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { QUIZ, isRedFlagged, recommendProduct } from "@/lib/data/quiz";
import { useQuiz } from "@/store/quiz";
import { getProductBySlug } from "@/lib/data/products";
import { useCart } from "@/store/cart";
import { track } from "@/components/site/analytics";
import { formatINR } from "@/lib/utils";

export function QuizRunner() {
  const t = useTranslations("quiz");
  const router = useRouter();
  const { step, answers, setAnswer, next, back, goto, reset } = useQuiz();
  const [showResult, setShowResult] = useState(false);

  const visibleQuestions = useMemo(() => QUIZ.filter((q) => !q.showIf || q.showIf(answers)), [answers]);
  const total = visibleQuestions.length;
  const safeStep = Math.min(step, total - 1);
  const q = visibleQuestions[safeStep];

  useEffect(() => {
    track("quiz_view_step", { step: safeStep, id: q?.id });
  }, [safeStep, q?.id]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      const prev = document.title;
      document.title = "Health Assessment";
      return () => {
        document.title = prev;
      };
    }
  }, []);

  if (showResult) return <Result onReset={() => { reset(); setShowResult(false); }} />;

  const value = (answers[q.id] as string) ?? "";
  const canContinue = !!value;
  const isLast = safeStep === total - 1;

  function handleContinue() {
    if (!canContinue) return;
    if (safeStep === 0) track("quiz_start", { intent: value });
    if (isLast) {
      track("quiz_complete", { red_flag: isRedFlagged(answers) });
      setShowResult(true);
      return;
    }
    next();
  }

  return (
    <div className="min-h-[calc(100vh-72px)] bg-surface-page">
      <header className="sticky top-0 z-10 border-b border-neutral-200 bg-surface-page">
        <div className="container-page flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-heading font-semibold text-neutral-900">
            <span aria-hidden className="logo-mark grid h-7 w-7 place-items-center rounded-lg text-xs font-bold text-neutral-50">
              S
            </span>
            <span className="text-sm">Sexuloon</span>
          </Link>
          <Button asChild variant="ghost" size="sm" aria-label={t("exit")}>
            <Link href="/">
              <X className="h-4 w-4" /> {t("exit")}
            </Link>
          </Button>
        </div>
        <div className="container-page pb-3">
          <Progress value={((safeStep + 1) / total) * 100} label={t("step", { current: safeStep + 1, total })} />
          <p className="mt-2 text-xs text-neutral-600">{t("step", { current: safeStep + 1, total })}</p>
        </div>
      </header>

      <main className="container-page py-8 md:py-12">
        <div className="mx-auto max-w-xl animate-slideInRight" key={q.id}>
          <h1 className="text-h2 text-balance text-neutral-900">{q.text}</h1>
          {q.hint && <p className="mt-2 text-sm text-neutral-600">{q.hint}</p>}

          <RadioGroup.Root
            value={value}
            onValueChange={(v) => setAnswer(q.id, v)}
            className="mt-6 space-y-2"
            aria-label={q.text}
          >
            {q.options.map((opt) => (
              <RadioGroup.Item
                key={opt.id}
                value={opt.id}
                className="group flex w-full cursor-pointer items-center gap-3 rounded-lg border border-neutral-200 bg-neutral-0 p-4 text-left transition-all hover:bg-neutral-50 data-[state=checked]:border-primary-600 data-[state=checked]:bg-primary-50 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary-300"
              >
                <span
                  aria-hidden
                  className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-neutral-400 group-data-[state=checked]:border-primary-600"
                >
                  <RadioGroup.Indicator className="block h-2 w-2 rounded-full bg-primary-600" />
                </span>
                <span className="text-base font-medium text-neutral-900">{opt.label}</span>
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>

          <div className="mt-6 flex items-center justify-between gap-2">
            <Button variant="ghost" size="md" onClick={() => back()} disabled={safeStep === 0}>
              <ArrowLeft className="h-4 w-4" /> {t("back")}
            </Button>
            <Button
              variant="primary"
              size="lg"
              onClick={handleContinue}
              disabled={!canContinue}
            >
              {t("continue")} <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => goto(safeStep)}
            className="mt-3 inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-700"
          >
            <Lock className="h-3 w-3" /> {t("save")}
          </button>
        </div>
      </main>

      <footer className="container-page py-6 text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs text-primary-800">
          <ShieldCheck className="h-3 w-3" /> {t("privacyFooter")}
        </p>
      </footer>
    </div>
  );
}

function Result({ onReset }: { onReset: () => void }) {
  const t = useTranslations("quiz.result");
  const tNav = useTranslations("nav");
  const router = useRouter();
  const { answers } = useQuiz();
  const flagged = isRedFlagged(answers);
  const slug = recommendProduct(answers);
  const product = slug ? getProductBySlug(slug) : null;
  const add = useCart((s) => s.add);

  function addProtocolToCart() {
    if (!product) return;
    const pack = product.packs.find((p) => p.id === "30") ?? product.packs[0];
    add({
      productSlug: product.slug,
      productName: product.name,
      packId: pack.id,
      packDays: pack.days,
      unitPrice: pack.price,
      qty: 1,
    });
    track("quiz_to_cart", { product: product.slug });
    router.push("/cart");
  }

  return (
    <div className="container-page py-10 md:py-16">
      <Badge variant="ayush" className="mb-3">{t("title")}</Badge>
      {flagged ? (
        <div className="rounded-xl border border-warning-600 bg-warning-100/50 p-5">
          <h1 className="text-h2 text-neutral-900">{t("redFlagTitle")}</h1>
          <p className="mt-3 max-w-prose text-body-md text-neutral-800">{t("redFlagBody")}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button asChild variant="primary" size="lg">
              <Link href="/consult">{t("talkPrimary")}</Link>
            </Button>
            <Button variant="ghost" size="lg" onClick={onReset}>
              Restart assessment
            </Button>
          </div>
        </div>
      ) : product ? (
        <>
          <h1 className="text-h1 text-neutral-900">{product.name} protocol</h1>
          <p className="mt-3 max-w-prose text-body-lg text-neutral-700">
            {t("interpretation", { concern: product.concernLabel.toLowerCase() })}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr]">
            <article className="rounded-lg border border-neutral-200 bg-neutral-0 p-5">
              <h2 className="text-h4 text-neutral-900">{t("recommendedProtocol")}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-body-md text-neutral-700">
                <li>{product.name} — {product.oneLiner}</li>
                <li>5-minute daily exercise plan (in your dashboard, free)</li>
                <li>Doctor follow-up at Day 21</li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button variant="primary" size="lg" onClick={addProtocolToCart}>
                  {t("addProtocol")} · {formatINR((product.packs.find((p) => p.id === "30") ?? product.packs[0]).price)}
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/consult">{t("talkPrimary")}</Link>
                </Button>
              </div>
            </article>

            <aside className="rounded-lg bg-primary-50 p-4">
              <h3 className="text-h5 text-neutral-900">{t("savePrompt")}</h3>
              <p className="mt-1 text-sm text-neutral-700">{t("savePromptBody")}</p>
              <div className="mt-3 flex gap-2">
                <input
                  type="tel"
                  inputMode="numeric"
                  placeholder="98xxxxxxxx"
                  className="h-10 flex-1 rounded-sm border border-neutral-300 bg-neutral-0 px-3 text-sm focus:border-primary-600 focus:outline-none focus:ring-[3px] focus:ring-primary-100"
                />
                <Button variant="primary" size="sm">Save</Button>
              </div>
            </aside>
          </div>
        </>
      ) : (
        <div className="rounded-xl bg-neutral-100 p-5">
          <h1 className="text-h2">Thanks for the answers.</h1>
          <p className="mt-2 text-body-md text-neutral-700">
            We don't have a single best protocol from these answers. Best next step is the free doctor consult.
          </p>
          <div className="mt-4">
            <Button asChild variant="primary" size="lg">
              <Link href="/consult">{t("talkPrimary")}</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
