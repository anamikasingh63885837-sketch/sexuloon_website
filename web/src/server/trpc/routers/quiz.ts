import { z } from "zod";
import { nanoid } from "nanoid";
import { router, publicProcedure, protectedProcedure } from "../trpc";
import { ipHash } from "../../services/encryption";

const answerValue = z.union([z.string(), z.array(z.string())]);

const RED_FLAG_KEYS = ["screen_cardiac", "screen_diabetes", "screen_meds"] as const;
const RED_FLAG_TRIGGER = "yes";

function isRedFlagged(answers: Record<string, string | string[]>): boolean {
  return RED_FLAG_KEYS.some((k) => {
    const v = answers[k];
    if (typeof v === "string") return v === RED_FLAG_TRIGGER;
    if (Array.isArray(v)) return v.includes(RED_FLAG_TRIGGER);
    return false;
  });
}

function recommendProductSlug(intent: string, redFlag: boolean): string | null {
  if (redFlag) return null;
  if (intent === "pe") return "sthir";
  if (intent === "ed") return "pravah";
  if (intent === "stamina") return "tej";
  return null;
}

export const quizRouter = router({
  submit: publicProcedure
    .input(
      z.object({
        intent: z.enum(["pe", "ed", "stamina", "exploring"]),
        answers: z.record(answerValue),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const flagged = isRedFlagged(input.answers as Record<string, string | string[]>);
      const slug = recommendProductSlug(input.intent, flagged);
      let recommendedProductId: string | null = null;
      if (slug) {
        const product = await ctx.db.product.findUnique({ where: { slug } });
        recommendedProductId = product?.id ?? null;
      }
      const resumeToken = nanoid(20);
      const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

      const created = await ctx.db.quizResponse.create({
        data: {
          userId: ctx.session?.userId ?? null,
          resumeToken,
          intent: input.intent,
          answers: input.answers as object,
          redFlagged: flagged,
          recommendedProductId,
          ipHash: ipHash(ctx.ip),
          expiresAt,
          completedAt: new Date(),
        },
      });

      return {
        id: created.id,
        resumeToken,
        redFlagged: flagged,
        recommendedProductSlug: slug,
      };
    }),

  resume: publicProcedure
    .input(z.object({ token: z.string().min(10).max(40) }))
    .query(async ({ ctx, input }) => {
      const r = await ctx.db.quizResponse.findUnique({ where: { resumeToken: input.token } });
      if (!r || r.expiresAt < new Date()) return null;
      return {
        intent: r.intent,
        answers: r.answers,
        redFlagged: r.redFlagged,
        recommendedProductId: r.recommendedProductId,
      };
    }),

  myResponses: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db.quizResponse.findMany({
      where: { userId: ctx.session.userId, deletedAt: null },
      orderBy: { createdAt: "desc" },
      take: 5,
    });
  }),
});
