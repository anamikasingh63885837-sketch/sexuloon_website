export type PackOption = {
  id: string;
  days: number;
  price: number;
  strikePrice?: number;
  saveLabel?: string;
};

export type Ingredient = {
  name: string;
  amountMg: number;
  source: string;
  testedFor: string;
};

export type FAQ = {
  q: string;
  a: string;
};

export type ReviewItem = {
  name: string;
  city: string;
  age: number;
  weeks: number;
  body: string;
};

export type Product = {
  slug: string;
  concern: "premature-ejaculation" | "erectile-dysfunction" | "low-stamina" | "testosterone";
  concernLabel: string;
  name: string;
  oneLiner: string;
  longBlurb: string;
  rating: number;
  reviewCount: number;
  panelLine: string;
  packs: PackOption[];
  benefits: string[];
  ingredients: Ingredient[];
  mechanism: string;
  timeline: { phase: string; weeks: string; body: string }[];
  faqs: FAQ[];
  reviews: ReviewItem[];
  doctor: {
    name: string;
    qualifications: string;
    regNumber: string;
    quote: string;
  };
};

export const PRODUCTS: Product[] = [
  {
    slug: "sthir",
    concern: "premature-ejaculation",
    concernLabel: "Premature Ejaculation",
    name: "Sthir",
    oneLiner: "Daily Ayurvedic support for steadier stamina.",
    longBlurb:
      "A daily Ayurvedic capsule designed to support steadier control over stamina. Pairs with the free 5-minute daily exercise plan in your dashboard for compounding effect.",
    rating: 4.6,
    reviewCount: 1247,
    panelLine: "Recommended by 4 of 5 doctors on our panel for mild-to-moderate PE.",
    packs: [
      { id: "trial", days: 7, price: 399 },
      { id: "30", days: 30, price: 1499 },
      { id: "90", days: 90, price: 3899, saveLabel: "Save ₹598" },
    ],
    benefits: [
      "Steadier control over stamina, week by week.",
      "Less performance anxiety in early sessions.",
      "Compounds with simple daily exercises (kegels, breath-work — included free in your dashboard).",
      "90-day money-back if no improvement, no questions asked.",
    ],
    ingredients: [
      { name: "Ashwagandha (root extract, standardised)", amountMg: 600, source: "Madhya Pradesh, India", testedFor: "Heavy metals, microbial, withanolide marker" },
      { name: "Kaunch beej (Mucuna pruriens)", amountMg: 200, source: "Wild-harvested, Kerala", testedFor: "Heavy metals, microbial, L-DOPA marker" },
      { name: "Shilajit (purified)", amountMg: 100, source: "Himalayan, batch-traceable", testedFor: "Heavy metals, fulvic acid marker" },
    ],
    mechanism:
      "Sthir's formula works on three pathways: stress (calming the nervous system), nervous response (modulating ejaculatory reflex), and stamina (supporting circulation). Most users see early changes from week 3-4 of consistent use; full-effect data is mapped at 12 weeks. Pair with the free 5-minute daily exercise plan for compounding effect.",
    timeline: [
      { phase: "Establishing baseline", weeks: "Week 1", body: "Probably nothing dramatic. Body is adapting." },
      { phase: "Subtle changes", weeks: "Week 2-3", body: "Sleep quality, energy, mood." },
      { phase: "First measurable effect", weeks: "Week 4-6", body: "What brought you here starts shifting." },
      { phase: "Consolidation", weeks: "Week 8-12", body: "Full effect; doctor evaluates whether to taper." },
    ],
    faqs: [
      {
        q: "Will Sthir cure my PE?",
        a: "No supplement can claim a cure, and any brand that says otherwise is misleading you. Sthir supports steadier stamina and works best alongside lifestyle changes and (where needed) doctor-guided behavioural techniques. Most users see meaningful change in 6-12 weeks.",
      },
      {
        q: "Are there side effects?",
        a: "In our internal data and listed ingredient profiles, side effects are rare and mild — typically mild stomach upset in the first 3-5 days. If you notice a rash, headache, or anything unexpected, stop and message us.",
      },
      {
        q: "Can I take this with diabetes / BP medication?",
        a: "Talk to a doctor before starting. Use the free consult — it's exactly what it's for.",
      },
      {
        q: "How is the package marked?",
        a: "Plain brown box, no logo, no product name on the outside. Sender on the courier label is \"WLNS Retail Pvt Ltd\".",
      },
      {
        q: "What's on my bank statement?",
        a: "\"WLNS RETAIL\" — that's it.",
      },
      {
        q: "Can I cancel a subscription anytime?",
        a: "Yes, one tap from the app or \"STOP\" on WhatsApp. We don't charge until 48 hours before each shipment.",
      },
      {
        q: "What if I see no change after a course?",
        a: "90-day money-back, no questions. Reply to your delivery email or WhatsApp us.",
      },
      {
        q: "Do I need a doctor consult first?",
        a: "Recommended, not required. The first one is free, and if the doctor thinks Sthir isn't right for you they'll say so.",
      },
    ],
    reviews: [
      { name: "Verified buyer", city: "Bengaluru", age: 32, weeks: 6, body: "Six weeks in, real change — and the Day-21 doctor follow-up actually helped recalibrate." },
      { name: "Verified buyer", city: "Pune", age: 38, weeks: 8, body: "Was sceptical. The COA published on the page is what got me to try." },
      { name: "Verified buyer", city: "Lucknow", age: 41, weeks: 12, body: "Plain packaging is a relief. My wife never asked, the courier never said anything." },
    ],
    doctor: {
      name: "Dr. A. Mehta",
      qualifications: "BAMS, MD (Ayurveda)",
      regNumber: "NMC-XXXXX-XXXXX",
      quote:
        "Sthir is one of two formulations I most often recommend for psychogenic PE. The published batch COA is what makes the difference for me — I can verify what I'm prescribing.",
    },
  },
  {
    slug: "tej",
    concern: "testosterone",
    concernLabel: "Testosterone Support",
    name: "Tej",
    oneLiner: "Ayurvedic support for energy, drive, and recovery.",
    longBlurb:
      "Tej is a daily Ayurvedic supplement targeting the three drivers most Indian men report flagging in their 30s and 40s: energy, drive, and slow recovery.",
    rating: 4.5,
    reviewCount: 821,
    panelLine: "Recommended for men 30-55 reporting persistent fatigue or low drive.",
    packs: [
      { id: "trial", days: 7, price: 399 },
      { id: "30", days: 30, price: 1599 },
      { id: "90", days: 90, price: 4199, saveLabel: "Save ₹598" },
    ],
    benefits: [
      "Steadier energy through the day, not the spike-and-crash of stimulants.",
      "Improved post-workout and post-stress recovery.",
      "Pairs with sleep and resistance training for measurable effect at 8-12 weeks.",
      "90-day money-back if no improvement.",
    ],
    ingredients: [
      { name: "Ashwagandha (root extract)", amountMg: 600, source: "Madhya Pradesh", testedFor: "Heavy metals, withanolide marker" },
      { name: "Safed Musli", amountMg: 300, source: "Chhattisgarh", testedFor: "Heavy metals, microbial" },
      { name: "Kaunch beej", amountMg: 150, source: "Kerala", testedFor: "Heavy metals, L-DOPA marker" },
    ],
    mechanism:
      "Tej supports HPG-axis function via well-studied Ayurvedic adaptogens. It is not a hormone replacement, and it doesn't claim to be. Effect compounds with consistent sleep (7+ hours) and 2-3 resistance sessions per week.",
    timeline: [
      { phase: "Adapting", weeks: "Week 1-2", body: "Sleep depth often improves first." },
      { phase: "Energy lift", weeks: "Week 3-5", body: "Steadier afternoon energy." },
      { phase: "Drive + recovery", weeks: "Week 6-10", body: "What you came for starts to show." },
      { phase: "Consolidation", weeks: "Week 12+", body: "Doctor reviews whether to continue, taper, or change." },
    ],
    faqs: [
      { q: "Is this a testosterone replacement?", a: "No. It is not. If your blood-test T levels are clinically low, you need an endocrinologist, not a supplement. The free consult will tell you which path applies." },
      { q: "Will I get aggressive or moody?", a: "No — these ingredients don't work like that. If you feel mood changes, stop and message us." },
    ],
    reviews: [
      { name: "Verified buyer", city: "Mumbai", age: 39, weeks: 10, body: "Energy through afternoon meetings. That alone made it worth it." },
    ],
    doctor: {
      name: "Dr. R. Iyer",
      qualifications: "MBBS, MD (Internal Medicine)",
      regNumber: "NMC-XXXXX-XXXXX",
      quote:
        "Most men coming to me with 'low T' need sleep, weights, and protein, in that order. For the men where lifestyle isn't the gap, Tej is on a short list I'm comfortable recommending.",
    },
  },
  {
    slug: "pravah",
    concern: "erectile-dysfunction",
    concernLabel: "Erectile Function",
    name: "Pravah",
    oneLiner: "Daily Ayurvedic support for circulation and erection quality.",
    longBlurb:
      "Pravah supports circulation and nervous-system function — the two pathways that govern erection quality. Doctor-recommended only after underlying cardiovascular and metabolic factors have been screened.",
    rating: 4.5,
    reviewCount: 612,
    panelLine: "Doctor-screened only. We will route to a cardiologist or endocrinologist where indicated.",
    packs: [
      { id: "trial", days: 7, price: 449 },
      { id: "30", days: 30, price: 1799 },
      { id: "90", days: 90, price: 4699, saveLabel: "Save ₹698" },
    ],
    benefits: [
      "Supports circulation; pairs with cardiovascular fitness and sleep.",
      "Reduces performance anxiety via adaptogenic ingredient base.",
      "Doctor follow-up at Day 21, 45, 90.",
      "90-day money-back.",
    ],
    ingredients: [
      { name: "Gokshura", amountMg: 500, source: "Rajasthan", testedFor: "Heavy metals, saponin marker" },
      { name: "Ashwagandha", amountMg: 400, source: "Madhya Pradesh", testedFor: "Heavy metals, withanolide marker" },
      { name: "Shilajit (purified)", amountMg: 100, source: "Himalayan", testedFor: "Heavy metals, fulvic acid marker" },
    ],
    mechanism:
      "Pravah is a daily-use Ayurvedic formulation, not an on-demand erection pill. We deliberately do not offer same-day mechanisms — those are out-of-scope for Ayurvedic proprietary medicines and require Rx pathway. Pravah is a 12-week protocol.",
    timeline: [
      { phase: "Adapting", weeks: "Week 1-2", body: "Sleep + stress markers begin to shift." },
      { phase: "Subtle improvements", weeks: "Week 3-6", body: "Morning function begins to feel different." },
      { phase: "Measurable change", weeks: "Week 7-12", body: "Doctor reviews against baseline." },
    ],
    faqs: [
      { q: "Why is this not an instant solution?", a: "Because Ayurvedic proprietary medicines aren't, and we don't pretend otherwise. If you need an on-demand option, your doctor will discuss prescription-pathway alternatives in your free consult." },
    ],
    reviews: [
      { name: "Verified buyer", city: "Delhi", age: 46, weeks: 10, body: "Doctor was upfront — checked my BP and sugars before recommending Pravah. That earned trust." },
    ],
    doctor: {
      name: "Dr. S. Chatterjee",
      qualifications: "MBBS, MD (Internal Medicine)",
      regNumber: "NMC-XXXXX-XXXXX",
      quote:
        "Erection quality is a window into cardiovascular and metabolic health. Pravah is part of a protocol — not a substitute for screening. We screen first.",
    },
  },
];

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
