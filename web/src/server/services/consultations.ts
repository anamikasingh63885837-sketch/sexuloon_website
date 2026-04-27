import type { PrismaClient, ConsultationChannel } from "@prisma/client";
import { TRPCError } from "@trpc/server";

/** IST is UTC+5:30 — kept simple here; convert with Intl.DateTimeFormat in real prod. */
const IST_OFFSET_MIN = 5 * 60 + 30;

function dayOfWeekInIST(d: Date) {
  const ist = new Date(d.getTime() + IST_OFFSET_MIN * 60 * 1000);
  return ist.getUTCDay();
}

function minutesIntoIST(d: Date) {
  const ist = new Date(d.getTime() + IST_OFFSET_MIN * 60 * 1000);
  return ist.getUTCHours() * 60 + ist.getUTCMinutes();
}

/** Generate slots for a doctor on a given IST date, in 15-minute increments. */
export async function getDoctorSlots(
  db: PrismaClient,
  input: { doctorId: string; date: Date; channel: ConsultationChannel }
) {
  const dow = dayOfWeekInIST(input.date);
  const av = await db.doctorAvailability.findMany({
    where: {
      doctorId: input.doctorId,
      weekday: dow,
      effectiveFrom: { lte: input.date },
      OR: [{ effectiveTo: null }, { effectiveTo: { gte: input.date } }],
    },
  });

  const startOfDayUtc = Date.UTC(
    input.date.getUTCFullYear(),
    input.date.getUTCMonth(),
    input.date.getUTCDate()
  );
  const slots: Date[] = [];
  for (const window of av) {
    for (let m = window.startMinutes; m + 15 <= window.endMinutes; m += 15) {
      const utcMs = startOfDayUtc + (m - IST_OFFSET_MIN) * 60 * 1000;
      slots.push(new Date(utcMs));
    }
  }

  // Subtract booked slots
  const booked = await db.consultation.findMany({
    where: {
      doctorId: input.doctorId,
      scheduledAt: { gte: input.date, lt: new Date(input.date.getTime() + 24 * 60 * 60 * 1000) },
      status: { in: ["REQUESTED", "CONFIRMED", "IN_PROGRESS"] },
    },
    select: { scheduledAt: true, durationMinutes: true },
  });
  const bookedMs = new Set(booked.map((b) => b.scheduledAt.getTime()));
  return slots.filter((s) => !bookedMs.has(s.getTime()));
}

export async function bookConsultation(
  db: PrismaClient,
  input: {
    patientId: string;
    doctorId: string;
    channel: ConsultationChannel;
    scheduledAt: Date;
    consentSnapshot: Record<string, unknown>;
  }
) {
  return db.$transaction(async (tx) => {
    const conflict = await tx.consultation.findFirst({
      where: {
        doctorId: input.doctorId,
        scheduledAt: input.scheduledAt,
        status: { in: ["REQUESTED", "CONFIRMED", "IN_PROGRESS"] },
      },
    });
    if (conflict) throw new TRPCError({ code: "CONFLICT", message: "Slot taken." });
    return tx.consultation.create({
      data: {
        patientId: input.patientId,
        doctorId: input.doctorId,
        channel: input.channel,
        scheduledAt: input.scheduledAt,
        status: "CONFIRMED",
        consentSnapshot: input.consentSnapshot,
      },
    });
  });
}
