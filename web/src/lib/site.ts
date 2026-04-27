export const SITE = {
  brand: "Sexuloon",
  legalEntity: "Wellness Retail Pvt Ltd",
  bankDescriptor: "WLNS RETAIL",
  domain: "brand.in",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://brand.in",
  contact: {
    careEmail: "care@brand.in",
    grievanceOfficer: {
      name: "Grievance Officer",
      email: "grievance@brand.in",
      phone: "+91-XXXXX-XXXXX",
    },
    dpo: "dpo@brand.in",
  },
  ayush: {
    license: "AYUSH-XX/XX/XXXX",
    manufacturer: "[GMP-certified manufacturer name]",
    manufacturerLicense: "MFG-XX-XX",
  },
  policy: {
    moneyBackDays: 90,
    codFee: 49,
  },
} as const;

export const TRUST_ITEMS = [
  { id: "ayush", labelKey: "trust.ayush" },
  { id: "tested", labelKey: "trust.tested" },
  { id: "plain", labelKey: "trust.plain" },
  { id: "cancel", labelKey: "trust.cancel" },
  { id: "doctor", labelKey: "trust.doctor" },
] as const;
