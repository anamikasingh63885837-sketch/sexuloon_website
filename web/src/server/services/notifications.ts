import { Resend } from "resend";
import { createHash } from "crypto";
import type { NotificationChannel, NotificationStatus } from "@prisma/client";
import { db } from "../db";
import { piiHash } from "./encryption";
import { logger } from "../logger";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

type SendInput = {
  templateKey: string;
  to: string;
  userId?: string | null;
  vars?: Record<string, unknown>;
};

async function record(opts: {
  channel: NotificationChannel;
  templateKey: string;
  to: string;
  userId?: string | null;
  status: NotificationStatus;
  providerId?: string;
  errorMessage?: string;
  payload?: unknown;
}) {
  await db.notificationLog.create({
    data: {
      userId: opts.userId ?? null,
      channel: opts.channel,
      templateKey: opts.templateKey,
      destinationHash: piiHash(opts.to),
      status: opts.status,
      providerId: opts.providerId ?? null,
      errorMessage: opts.errorMessage ?? null,
      payloadHash: opts.payload
        ? createHash("sha256").update(JSON.stringify(opts.payload)).digest("hex")
        : null,
    },
  });
}

async function checkOptIn(userId: string | null | undefined, channel: NotificationChannel) {
  if (!userId) return true;
  const pref = await db.notificationPreference.findUnique({ where: { userId } });
  if (!pref) return true;
  if (channel === "EMAIL") return pref.email;
  if (channel === "SMS") return pref.sms;
  if (channel === "WHATSAPP") return pref.whatsapp;
  if (channel === "PUSH") return pref.push;
  return true;
}

// =========================================================================
// EMAIL — Resend; subject lines never reveal SKU/condition
// =========================================================================

const EMAIL_SUBJECTS: Record<string, (vars: Record<string, unknown>) => string> = {
  "welcome.w1": () => "You took the first step. Here's what's next.",
  "welcome.w2": () => "About our doctors — the one thing we won't compromise on.",
  "welcome.w3": () => "5 questions we get a lot. Honest answers below.",
  "abandoned.ac1": () => "Your cart's still here. So is your assessment.",
  "abandoned.ac2": () => "If something stopped you, we'd like to know.",
  "abandoned.ac3": () => "Last note from us — then we'll stop.",
  "post.p1": () => "Order confirmed — here's exactly what happens next.",
  "post.p2": () => "Day 1: a 90-second read before your first dose.",
  "post.p3": () => "One question, one tap.",
  "post.p4": () => "Your free 21-day follow-up — when works?",
  "post.p5": () => "Halfway. Don't lose the gain now.",
  "refill.r1": () => "Your pack runs out next week.",
  "refill.r2": () => "Last 24 hours to confirm refill.",
};

export async function sendEmail(input: SendInput) {
  if (!(await checkOptIn(input.userId, "EMAIL"))) {
    await record({ channel: "EMAIL", templateKey: input.templateKey, to: input.to, userId: input.userId, status: "OPTED_OUT" });
    return { ok: false, reason: "opted_out" as const };
  }
  if (!resend) {
    logger.warn({ template: input.templateKey }, "email.dev_log");
    await record({ channel: "EMAIL", templateKey: input.templateKey, to: input.to, userId: input.userId, status: "QUEUED" });
    return { ok: true, dev: true };
  }
  const subject = EMAIL_SUBJECTS[input.templateKey]?.(input.vars ?? {}) ?? "Update from Sexuloon";
  try {
    const res = await resend.emails.send({
      from: process.env.EMAIL_FROM ?? "Sexuloon Care <care@brand.in>",
      to: input.to,
      subject,
      html: renderEmailHtml(input.templateKey, input.vars ?? {}),
    });
    await record({
      channel: "EMAIL",
      templateKey: input.templateKey,
      to: input.to,
      userId: input.userId,
      status: "SENT",
      providerId: res.data?.id,
      payload: input.vars,
    });
    return { ok: true };
  } catch (e) {
    await record({
      channel: "EMAIL",
      templateKey: input.templateKey,
      to: input.to,
      userId: input.userId,
      status: "FAILED",
      errorMessage: (e as Error).message,
    });
    return { ok: false, reason: "provider_error" as const };
  }
}

function renderEmailHtml(template: string, vars: Record<string, unknown>) {
  // Real templates would live under emails/ as React Email components.
  // For this scaffold, render a tiny safe wrapper.
  const safe = (v: unknown) => String(v ?? "").replace(/[<>&]/g, "");
  const lines = Object.entries(vars)
    .map(([k, v]) => `<p style="margin:0 0 8px"><strong>${safe(k)}:</strong> ${safe(v)}</p>`)
    .join("");
  return `<!doctype html><html><body style="font-family:Inter,Arial,sans-serif;color:#1A1A1A">
    <p style="margin:0 0 12px">${safe(template)}</p>${lines}
  </body></html>`;
}

// =========================================================================
// SMS — MSG91 with DLT-registered template IDs
// =========================================================================

export async function sendSms(input: SendInput) {
  if (!(await checkOptIn(input.userId, "SMS"))) {
    await record({ channel: "SMS", templateKey: input.templateKey, to: input.to, userId: input.userId, status: "OPTED_OUT" });
    return { ok: false, reason: "opted_out" as const };
  }
  const apiKey = process.env.MSG91_AUTH_KEY;
  const templateId = process.env.MSG91_OTP_TEMPLATE_ID;
  if (!apiKey || !templateId) {
    logger.warn({ template: input.templateKey, vars: input.vars }, "sms.dev_log");
    await record({ channel: "SMS", templateKey: input.templateKey, to: input.to, userId: input.userId, status: "QUEUED" });
    return { ok: true, dev: true };
  }
  try {
    const res = await fetch("https://control.msg91.com/api/v5/flow", {
      method: "POST",
      headers: { "Content-Type": "application/json", authkey: apiKey },
      body: JSON.stringify({
        template_id: templateId,
        sender: process.env.MSG91_SENDER_ID,
        short_url: 0,
        recipients: [{ mobiles: `91${input.to}`, ...input.vars }],
      }),
    });
    if (!res.ok) throw new Error(`MSG91 ${res.status}`);
    const body = (await res.json()) as { request_id?: string };
    await record({
      channel: "SMS",
      templateKey: input.templateKey,
      to: input.to,
      userId: input.userId,
      status: "SENT",
      providerId: body.request_id,
      payload: { templateId },
    });
    return { ok: true };
  } catch (e) {
    await record({
      channel: "SMS",
      templateKey: input.templateKey,
      to: input.to,
      userId: input.userId,
      status: "FAILED",
      errorMessage: (e as Error).message,
    });
    return { ok: false };
  }
}

// =========================================================================
// WhatsApp — Gupshup (Business approved under Health & Wellness, not Sexual Health)
// =========================================================================

export async function sendWhatsApp(input: SendInput) {
  if (!(await checkOptIn(input.userId, "WHATSAPP"))) {
    await record({ channel: "WHATSAPP", templateKey: input.templateKey, to: input.to, userId: input.userId, status: "OPTED_OUT" });
    return { ok: false, reason: "opted_out" as const };
  }
  const apiKey = process.env.GUPSHUP_API_KEY;
  const appName = process.env.GUPSHUP_APP_NAME;
  const source = process.env.GUPSHUP_SOURCE_NUMBER;
  if (!apiKey || !appName || !source) {
    logger.warn({ template: input.templateKey, vars: input.vars }, "wa.dev_log");
    await record({ channel: "WHATSAPP", templateKey: input.templateKey, to: input.to, userId: input.userId, status: "QUEUED" });
    return { ok: true, dev: true };
  }
  try {
    const params = new URLSearchParams();
    params.set("channel", "whatsapp");
    params.set("source", source);
    params.set("destination", `91${input.to}`);
    params.set("template", JSON.stringify({ id: input.templateKey, params: Object.values(input.vars ?? {}) }));
    params.set("src.name", appName);
    const res = await fetch("https://api.gupshup.io/wa/api/v1/template/msg", {
      method: "POST",
      headers: { apikey: apiKey, "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    if (!res.ok) throw new Error(`Gupshup ${res.status}`);
    const body = (await res.json()) as { messageId?: string };
    await record({
      channel: "WHATSAPP",
      templateKey: input.templateKey,
      to: input.to,
      userId: input.userId,
      status: "SENT",
      providerId: body.messageId,
    });
    return { ok: true };
  } catch (e) {
    await record({
      channel: "WHATSAPP",
      templateKey: input.templateKey,
      to: input.to,
      userId: input.userId,
      status: "FAILED",
      errorMessage: (e as Error).message,
    });
    return { ok: false };
  }
}
