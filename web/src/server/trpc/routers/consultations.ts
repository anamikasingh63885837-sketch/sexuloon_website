import { z } from "zod";
import { router, publicProcedure, protectedProcedure, doctorProcedure } from "../trpc";
import { TRPCError } from "@trpc/server";
import { getDoctorSlots, bookConsultation } from "../../services/consultations";
import { recordConsent } from "../../services/consent";
import { audit } from "../../services/audit";
import { encryptPII } from "../../services/encryption";

const channelSchema = z.enum(["VIDEO", "VOICE", "CHAT"]);

export const consultationsRouter = router({
  doctors: publicProcedure.query(({ ctx }) =>
    ctx.db.doctor.findMany({
      where: { isAcceptingPatients: true, deletedAt: null },
      select: {
        id: true,
        displayName: true,
        qualifications: true,
        nmcRegNumber: true,
        languages: true,
        channels: true,
        bio: true,
        experienceYears: true,
      },
    })
  ),

  slots: publicProcedure
    .input(z.object({ doctorId: z.string(), date: z.date(), channel: channelSchema }))
    .query(({ ctx, input }) => getDoctorSlots(ctx.db, input)),

  book: protectedProcedure
    .input(
      z.object({
        doctorId: z.string(),
        scheduledAt: z.date(),
        channel: channelSchema,
        telemedConsentText: z.string().min(20),
        recordingConsent: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await recordConsent({
        userId: ctx.session.userId,
        scope: "TELEMEDICINE",
        granted: true,
        language: ctx.locale,
        policyText: input.telemedConsentText,
        ip: ctx.ip,
        userAgent: ctx.userAgent,
      });
      if (input.recordingConsent) {
        await recordConsent({
          userId: ctx.session.userId,
          scope: "RECORDING",
          granted: true,
          language: ctx.locale,
          policyText: "Doctor-call recording for quality and clinical record purposes.",
          ip: ctx.ip,
          userAgent: ctx.userAgent,
        });
      }
      const created = await bookConsultation(ctx.db, {
        patientId: ctx.session.userId,
        doctorId: input.doctorId,
        channel: input.channel,
        scheduledAt: input.scheduledAt,
        consentSnapshot: { telemed: input.telemedConsentText, recording: input.recordingConsent },
      });
      await audit({
        actorId: ctx.session.userId,
        targetUserId: ctx.session.userId,
        action: "PII_WRITE",
        resource: `consultation:${created.id}`,
        resourceId: created.id,
      });
      return created;
    }),

  myConsultations: protectedProcedure.query(({ ctx }) =>
    ctx.db.consultation.findMany({
      where: { patientId: ctx.session.userId, deletedAt: null },
      orderBy: { scheduledAt: "desc" },
      include: { doctor: true, prescription: { select: { id: true, status: true, signedAt: true } } },
    })
  ),

  // Doctor-only: write notes + draft prescription
  saveNotes: doctorProcedure
    .input(z.object({ consultationId: z.string(), notes: z.string().max(20000) }))
    .mutation(async ({ ctx, input }) => {
      const consult = await ctx.db.consultation.findUnique({
        where: { id: input.consultationId },
        include: { doctor: true },
      });
      if (!consult || consult.doctor.userId !== ctx.session.userId) {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      await audit({
        actorId: ctx.session.userId,
        targetUserId: consult.patientId,
        action: "CONSULT_NOTE_READ",
        resource: `consultation:${consult.id}`,
        resourceId: consult.id,
      });
      return ctx.db.consultation.update({
        where: { id: consult.id },
        data: { notes: encryptPII(input.notes) },
      });
    }),
});
