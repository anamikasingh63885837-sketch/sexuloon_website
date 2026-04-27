import { z } from "zod";
import { router, publicProcedure } from "../trpc";
import { withCache, cacheKeys } from "../../redis";

export const catalogRouter = router({
  productBySlug: publicProcedure
    .input(z.object({ slug: z.string().min(1).max(120) }))
    .query(async ({ ctx, input }) => {
      return withCache(cacheKeys.product(input.slug), 300, async () => {
        const p = await ctx.db.product.findFirst({
          where: { slug: input.slug, isActive: true, deletedAt: null },
          include: {
            variants: { where: { isActive: true, deletedAt: null }, orderBy: { position: "asc" } },
            ingredients: { orderBy: { position: "asc" } },
            faqs: { orderBy: { position: "asc" } },
            timeline: { orderBy: { position: "asc" } },
            endorsements: { include: { doctor: true } },
          },
        });
        return p;
      });
    }),

  byConcern: publicProcedure
    .input(z.object({ concern: z.string().min(1).max(80) }))
    .query(async ({ ctx, input }) => {
      return withCache(cacheKeys.productList(input.concern), 300, async () => {
        return ctx.db.product.findMany({
          where: { concernSlug: input.concern, isActive: true, deletedAt: null },
          include: {
            variants: { where: { isActive: true }, orderBy: { position: "asc" } },
          },
          orderBy: { ratingAvg: "desc" },
        });
      });
    }),

  search: publicProcedure
    .input(z.object({ q: z.string().min(1).max(80) }))
    .query(async ({ ctx, input }) => {
      // Postgres full-text search on Product.searchVector + BlogPost.searchVector
      // Set up via migration: tsvector + GIN index + trigger to keep up-to-date
      const products = await ctx.db.$queryRaw<
        { id: string; slug: string; name: string; concern: string }[]
      >`
        SELECT id, slug, name, "concernSlug" as concern
        FROM "Product"
        WHERE "isActive" = true AND "deletedAt" IS NULL
          AND "searchVector" @@ websearch_to_tsquery('simple', ${input.q})
        ORDER BY ts_rank("searchVector", websearch_to_tsquery('simple', ${input.q})) DESC
        LIMIT 10
      `;
      return { products };
    }),

  pincodeCheck: publicProcedure
    .input(z.object({ pincode: z.string().regex(/^\d{6}$/) }))
    .query(async ({ input }) => {
      // MVP heuristic — replace with carrier feasibility table.
      const pin = input.pincode;
      const serviceable = !pin.startsWith("00");
      return {
        pincode: pin,
        serviceable,
        codAvailable: serviceable && Number(pin[0]) >= 4,
        etaDays: serviceable ? "3-5" : null,
      };
    }),
});
