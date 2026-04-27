import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { QuizRunner } from "@/components/quiz/quiz-runner";

export const metadata: Metadata = {
  title: "Health Assessment",
  description: "A 4-minute, anonymous, doctor-built assessment. No login. No judgment.",
  robots: { index: false, follow: false },
};

export default async function QuizPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <QuizRunner />;
}
