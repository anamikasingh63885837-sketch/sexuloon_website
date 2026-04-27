import { setRequestLocale } from "next-intl/server";
import { CheckoutFlow } from "@/components/checkout/checkout-flow";

export const metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CheckoutFlow />;
}
