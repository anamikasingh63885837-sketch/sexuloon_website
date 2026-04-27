/* eslint-disable no-console */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  console.log("Seeding…");

  const concerns = [
    { slug: "premature-ejaculation", name: "Premature Ejaculation" },
    { slug: "erectile-dysfunction", name: "Erectile Function" },
    { slug: "low-stamina", name: "Low Stamina & Libido" },
    { slug: "testosterone", name: "Testosterone Support" },
  ];
  for (const c of concerns) {
    await db.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: { slug: c.slug, name: c.name },
    });
  }

  const products = [
    {
      slug: "sthir",
      name: "Sthir",
      concern: "premature-ejaculation",
      oneLiner: "Daily Ayurvedic support for steadier stamina.",
      blurb: "A daily Ayurvedic capsule designed to support steadier control over stamina.",
      mech: "Three pathways: stress, ejaculatory reflex, circulation.",
      packs: [
        { sku: "STHIR-7", days: 7, paise: 39900 },
        { sku: "STHIR-30", days: 30, paise: 149900 },
        { sku: "STHIR-90", days: 90, paise: 389900 },
      ],
    },
    {
      slug: "tej",
      name: "Tej",
      concern: "testosterone",
      oneLiner: "Ayurvedic support for energy, drive, and recovery.",
      blurb: "Tej is a daily Ayurvedic supplement targeting energy, drive, recovery.",
      mech: "Adaptogenic ingredients support HPG-axis function.",
      packs: [
        { sku: "TEJ-7", days: 7, paise: 39900 },
        { sku: "TEJ-30", days: 30, paise: 159900 },
        { sku: "TEJ-90", days: 90, paise: 419900 },
      ],
    },
    {
      slug: "pravah",
      name: "Pravah",
      concern: "erectile-dysfunction",
      oneLiner: "Daily Ayurvedic support for circulation and erection quality.",
      blurb: "Pravah supports circulation and nervous-system function.",
      mech: "Daily-use formulation. Not on-demand. 12-week protocol.",
      packs: [
        { sku: "PRAVAH-7", days: 7, paise: 44900 },
        { sku: "PRAVAH-30", days: 30, paise: 179900 },
        { sku: "PRAVAH-90", days: 90, paise: 469900 },
      ],
    },
  ];

  for (const p of products) {
    const cat = await db.category.findUnique({ where: { slug: p.concern } });
    const product = await db.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        name: p.name,
        oneLiner: p.oneLiner,
        longBlurb: p.blurb,
        mechanism: p.mech,
        concernSlug: p.concern,
        categoryId: cat?.id,
        ayushLicense: "AYUSH-XX/XX/XXXX",
        manufacturer: "GMP Partner Mfr Pvt Ltd",
        gstRate: 12,
      },
    });
    for (let i = 0; i < p.packs.length; i++) {
      const pack = p.packs[i];
      const variant = await db.productVariant.upsert({
        where: { sku: pack.sku },
        update: {},
        create: {
          productId: product.id,
          sku: pack.sku,
          packDays: pack.days,
          priceINRPaise: pack.paise,
          position: i,
        },
      });
      await db.inventoryItem.upsert({
        where: { variantId: variant.id },
        update: {},
        create: {
          productId: product.id,
          variantId: variant.id,
          onHand: 500,
          reserved: 0,
          reorderLevel: 100,
        },
      });
    }
  }

  console.log("Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
