import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://brand.in"),
  title: { default: "Wellness · Sexuloon", template: "%s · Sexuloon" },
  description: "Diagnostic-first sexual wellness for Indian men. Doctor-led, AYUSH-licensed, discreet by default.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAF7",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
