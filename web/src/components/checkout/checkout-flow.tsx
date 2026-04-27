"use client";

import { useMemo, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useRouter, Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Input, FieldLabel, FieldHelp } from "@/components/ui/input";
import { Stepper } from "@/components/ui/stepper";
import { RadioCardGroup, RadioCard } from "@/components/ui/radio-card";
import { DiscreetBanner } from "@/components/site/discreet-banner";
import { useCart } from "@/store/cart";
import { formatINR } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { Lock, IndianRupee } from "lucide-react";
import { track } from "@/components/site/analytics";

const addressSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  phone: z.string().regex(/^[6-9]\d{9}$/, "We need a 10-digit Indian number — without +91."),
  pincode: z.string().regex(/^\d{6}$/, "Pincode must be 6 digits."),
  addressLine1: z.string().min(4, "Please enter an address."),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "Please enter a city."),
  state: z.string().min(2, "Please enter a state."),
});

type AddressData = z.infer<typeof addressSchema>;

type Payment = "upi" | "card" | "cod" | "paylater";

const STEPS = ["address", "delivery", "payment", "review"] as const;
type Step = (typeof STEPS)[number];

export function CheckoutFlow() {
  const t = useTranslations("checkout");
  const router = useRouter();
  const { lines, subtotal, clear } = useCart();
  const [step, setStep] = useState<Step>("address");
  const [address, setAddress] = useState<AddressData | null>(null);
  const [delivery, setDelivery] = useState<string>("standard");
  const [payment, setPayment] = useState<Payment>("upi");
  const [subscribe, setSubscribe] = useState(false);
  const [placing, setPlacing] = useState(false);

  const stepIndex = STEPS.indexOf(step);

  const form = useForm<AddressData>({
    resolver: zodResolver(addressSchema) as Resolver<AddressData>,
    defaultValues: address ?? undefined,
    mode: "onBlur",
  });

  const sub = subtotal();
  const codFee = payment === "cod" ? SITE.policy.codFee : 0;
  const total = sub + codFee;
  const isPincodeServiceable = useMemo(() => {
    const pin = form.watch("pincode");
    if (!pin || pin.length !== 6) return null;
    return !pin.startsWith("00");
  }, [form]);

  if (lines.length === 0) {
    return (
      <div className="container-page py-12">
        <h1 className="text-h2">Your cart is empty.</h1>
        <Button asChild variant="primary" size="lg" className="mt-4">
          <Link href="/men/premature-ejaculation">Browse</Link>
        </Button>
      </div>
    );
  }

  function onAddressSubmit(values: AddressData) {
    setAddress(values);
    track("begin_checkout", { value: sub, currency: "INR" });
    setStep("delivery");
  }

  function placeOrder() {
    setPlacing(true);
    track("purchase", {
      value: total,
      currency: "INR",
      payment_type: payment,
      items: lines.map((l) => ({
        item_id: `${l.productSlug}-${l.packId}`,
        item_name: l.productName,
        price: l.unitPrice,
        quantity: l.qty,
      })),
      subscription: subscribe,
    });
    setTimeout(() => {
      clear();
      setPlacing(false);
      router.push("/account/orders/confirmation" as never);
    }, 600);
  }

  return (
    <div className="container-page py-8 md:py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-h2">{t("title")}</h1>
        <p className="hidden items-center gap-1 text-xs text-neutral-600 md:flex">
          <Lock className="h-3 w-3" /> {t("secure")}
        </p>
      </div>

      <Stepper
        current={stepIndex}
        steps={STEPS.map((s) => ({ label: t(`steps.${s}`) }))}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          {step === "address" && (
            <form
              onSubmit={form.handleSubmit(onAddressSubmit)}
              className="space-y-4 rounded-lg bg-neutral-0 p-5 shadow-elev-1"
              noValidate
            >
              <h2 className="text-h4 text-neutral-900">{t("address.title")}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <Field id="name" label={t("address.name")}>
                  <Input id="name" autoComplete="name" {...form.register("name")} invalid={!!form.formState.errors.name} />
                  <FieldHelp error>{form.formState.errors.name?.message}</FieldHelp>
                </Field>
                <Field id="phone" label={t("address.phone")}>
                  <Input
                    id="phone"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    {...form.register("phone")}
                    invalid={!!form.formState.errors.phone}
                  />
                  <FieldHelp error>{form.formState.errors.phone?.message}</FieldHelp>
                </Field>
                <Field id="pincode" label={t("address.pincode")}>
                  <Input
                    id="pincode"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    {...form.register("pincode")}
                    invalid={!!form.formState.errors.pincode}
                  />
                  {form.formState.errors.pincode?.message ? (
                    <FieldHelp error>{form.formState.errors.pincode.message}</FieldHelp>
                  ) : isPincodeServiceable === true ? (
                    <FieldHelp>We deliver here in 3-5 days.</FieldHelp>
                  ) : isPincodeServiceable === false ? (
                    <FieldHelp error>Not yet serviced — get notified when we go live.</FieldHelp>
                  ) : null}
                </Field>
                <Field id="addressLine1" label={t("address.addressLine1")}>
                  <Input id="addressLine1" autoComplete="address-line1" {...form.register("addressLine1")} invalid={!!form.formState.errors.addressLine1} />
                </Field>
                <Field id="addressLine2" label={t("address.addressLine2")} optional>
                  <Input id="addressLine2" autoComplete="address-line2" {...form.register("addressLine2")} />
                </Field>
                <Field id="city" label={t("address.city")}>
                  <Input id="city" autoComplete="address-level2" {...form.register("city")} invalid={!!form.formState.errors.city} />
                </Field>
                <Field id="state" label={t("address.state")}>
                  <Input id="state" autoComplete="address-level1" {...form.register("state")} invalid={!!form.formState.errors.state} />
                </Field>
              </div>

              <p className="text-xs text-neutral-600">
                {t("address.discreetNote", { entity: SITE.legalEntity })}
              </p>
              <Button type="submit" variant="primary" size="lg">Continue to delivery</Button>
            </form>
          )}

          {step === "delivery" && (
            <div className="space-y-4 rounded-lg bg-neutral-0 p-5 shadow-elev-1">
              <h2 className="text-h4 text-neutral-900">{t("delivery.title")}</h2>
              <RadioCardGroup value={delivery} onValueChange={setDelivery} className="space-y-2">
                <RadioCard value="standard" label="Standard — 3-5 days" description="Free" />
                <RadioCard value="weekend" label="Saturday delivery" description={t("delivery.weekendNote")} />
                <RadioCard value="express" label="Express — 2 days" description="₹79" />
              </RadioCardGroup>
              <div className="flex justify-between">
                <Button variant="ghost" size="md" onClick={() => setStep("address")}>← Back</Button>
                <Button variant="primary" size="lg" onClick={() => setStep("payment")}>
                  Continue to payment
                </Button>
              </div>
            </div>
          )}

          {step === "payment" && (
            <div className="space-y-4 rounded-lg bg-neutral-0 p-5 shadow-elev-1">
              <h2 className="text-h4 text-neutral-900">{t("payment.title")}</h2>
              <RadioCardGroup
                value={payment}
                onValueChange={(v) => setPayment(v as Payment)}
                className="space-y-2"
              >
                <RadioCard
                  value="upi"
                  label={t("payment.upi")}
                  description={t("payment.upiHint")}
                  trailing={<IndianRupee className="h-4 w-4 text-primary-600" aria-hidden />}
                />
                <RadioCard value="card" label={t("payment.card")} />
                <RadioCard
                  value="cod"
                  label={t("payment.cod")}
                  description={
                    <>
                      <span className="font-semibold text-warning-700">
                        {t("payment.codFee", { fee: SITE.policy.codFee })}
                      </span>{" "}
                      · {t("payment.codSlipNote")}
                    </>
                  }
                />
                <RadioCard value="paylater" label={t("payment.paylater")} />
              </RadioCardGroup>
              <div className="flex justify-between">
                <Button variant="ghost" size="md" onClick={() => setStep("delivery")}>← Back</Button>
                <Button variant="primary" size="lg" onClick={() => setStep("review")}>
                  Review order
                </Button>
              </div>
            </div>
          )}

          {step === "review" && (
            <div className="space-y-4 rounded-lg bg-neutral-0 p-5 shadow-elev-1">
              <h2 className="text-h4 text-neutral-900">{t("review.title")}</h2>

              <section>
                <h3 className="text-sm font-semibold text-neutral-700">Ship to</h3>
                <p className="text-sm text-neutral-700">
                  {address?.name} · {address?.phone}
                </p>
                <p className="text-sm text-neutral-700">
                  {address?.addressLine1}{address?.addressLine2 ? `, ${address?.addressLine2}` : ""}, {address?.city}, {address?.state} — {address?.pincode}
                </p>
              </section>

              <section className="rounded-md bg-primary-50 p-3 text-sm text-primary-800">
                <p className="font-semibold">{t("bankPreview", { descriptor: SITE.bankDescriptor })}</p>
              </section>

              <fieldset className="rounded-md border border-neutral-200 p-3">
                <label className="flex items-start gap-2 text-sm text-neutral-800">
                  <input
                    type="checkbox"
                    checked={subscribe}
                    onChange={(e) => setSubscribe(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded-sm border-neutral-400 text-primary-600 focus:ring-primary-300"
                  />
                  <span>
                    <strong className="block text-neutral-900">
                      {t("review.subscriptionTitle")}
                    </strong>
                    <span className="block text-neutral-700">{t("review.subscriptionBody")}</span>
                    <span className="mt-1 block text-xs text-neutral-500">{t("review.subscriptionDefault")}</span>
                  </span>
                </label>
              </fieldset>

              <p className="text-xs text-neutral-600">{t("review.compliance")}</p>
              <p className="text-xs text-neutral-600">{t("review.consent")}</p>

              <div className="flex justify-between">
                <Button variant="ghost" size="md" onClick={() => setStep("payment")}>← Back</Button>
                <Button variant="primary" size="lg" onClick={placeOrder} loading={placing}>
                  {t("review.place")} · {formatINR(total)}
                </Button>
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-3 lg:sticky lg:top-24">
          <DiscreetBanner />
          <div className="rounded-lg bg-neutral-0 p-4 shadow-elev-1">
            <h3 className="text-sm font-semibold text-neutral-700">Order summary</h3>
            <ul className="mt-2 space-y-1 text-sm text-neutral-700">
              {lines.map((l) => (
                <li key={`${l.productSlug}-${l.packId}`} className="flex justify-between">
                  <span>{l.productName} · {l.packDays}d × {l.qty}</span>
                  <span>{formatINR(l.unitPrice * l.qty)}</span>
                </li>
              ))}
            </ul>
            <hr className="my-3 border-neutral-200" />
            <dl className="space-y-1 text-sm">
              <Row label="Subtotal" value={formatINR(sub)} />
              {codFee > 0 && <Row label="COD handling" value={formatINR(codFee)} />}
              <Row label="Shipping" value={delivery === "express" ? "₹79" : "Free"} />
              <hr className="my-2 border-neutral-200" />
              <Row label="Total" value={formatINR(total)} bold />
            </dl>
          </div>
          <p className="rounded-md bg-neutral-100 p-3 text-xs text-neutral-600">{t("secure")}</p>
        </aside>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  optional,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} optional={optional}>
        {label}
      </FieldLabel>
      {children}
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
