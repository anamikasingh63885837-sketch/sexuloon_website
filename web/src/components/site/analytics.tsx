"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

type Consent = { analytics: boolean; marketing: boolean };

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const META_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

export function Analytics() {
  const [consent, setConsent] = useState<Consent>({ analytics: false, marketing: false });

  useEffect(() => {
    function read() {
      try {
        const raw = window.localStorage.getItem("brand-consent-v1");
        if (!raw) return;
        const parsed = JSON.parse(raw) as Consent;
        setConsent({ analytics: !!parsed.analytics, marketing: !!parsed.marketing });
      } catch {}
    }
    read();
    function onConsent(e: Event) {
      const detail = (e as CustomEvent<Consent>).detail;
      if (detail) setConsent({ analytics: !!detail.analytics, marketing: !!detail.marketing });
    }
    window.addEventListener("brand-consent", onConsent as EventListener);
    return () => window.removeEventListener("brand-consent", onConsent as EventListener);
  }, []);

  return (
    <>
      {GA_ID && consent.analytics && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {CLARITY_ID && consent.analytics && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,'clarity','script','${CLARITY_ID}');`}
        </Script>
      )}
      {META_ID && consent.marketing && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init','${META_ID}'); fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}

export function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
  w.gtag?.("event", event, params);
  w.fbq?.("trackCustom", event, params);
}
