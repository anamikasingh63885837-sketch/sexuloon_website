export type Article = {
  slug: string;
  topic: string;
  title: string;
  excerpt: string;
  readTime: number;
  reviewedBy: { name: string; reg: string };
  publishedISO: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "premature-ejaculation-causes-treatment",
    topic: "Stamina",
    title: "Premature Ejaculation: Causes, Treatment & When to See a Doctor",
    excerpt:
      "A non-clinical, non-shaming guide to one of the most-googled and least-discussed conditions in Indian men.",
    readTime: 9,
    reviewedBy: { name: "Dr. A. Mehta", reg: "NMC-XXXXX-XXXXX" },
    publishedISO: "2026-04-15",
  },
  {
    slug: "understanding-testosterone-low-t-indian-men",
    topic: "Testosterone",
    title: "Understanding Testosterone: Signs of Low T in Indian Men",
    excerpt:
      "What testosterone actually does, what 'low T' means medically, and the signals worth taking to a doctor — minus the hype.",
    readTime: 10,
    reviewedBy: { name: "Dr. R. Iyer", reg: "NMC-XXXXX-XXXXX" },
    publishedISO: "2026-04-22",
  },
  {
    slug: "morning-erections-what-they-mean",
    topic: "Erections",
    title: "Morning erections: what they mean, what missing them means",
    excerpt: "A simple guide to a single signal that tells your doctor a lot.",
    readTime: 5,
    reviewedBy: { name: "Dr. S. Chatterjee", reg: "NMC-XXXXX-XXXXX" },
    publishedISO: "2026-04-08",
  },
];
