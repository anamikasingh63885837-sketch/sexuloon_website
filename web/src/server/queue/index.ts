import { Queue, type QueueOptions, type JobsOptions } from "bullmq";
import { redis } from "../redis";

const connection = { connection: redis } satisfies Pick<QueueOptions, "connection">;

export const QUEUES = {
  notifications: new Queue("notifications", connection),
  abandonedCart: new Queue("abandoned-cart", connection),
  refillReminder: new Queue("refill-reminder", connection),
  consultFollowUp: new Queue("consult-follow-up", connection),
  reviewRequest: new Queue("review-request", connection),
  inventory: new Queue("inventory", connection),
  subscriptions: new Queue("subscriptions", connection),
  sitemap: new Queue("sitemap", connection),
  dsar: new Queue("dsar", connection),
} as const;

export const defaultJobOpts: JobsOptions = {
  attempts: 3,
  backoff: { type: "exponential", delay: 60_000 },
  removeOnComplete: { age: 24 * 3600, count: 1000 },
  removeOnFail: { age: 7 * 24 * 3600 },
};

/** Register cron-style schedules. Idempotent on boot. */
export async function ensureScheduledJobs() {
  await QUEUES.abandonedCart.add(
    "abandoned-cart-sweep",
    {},
    { ...defaultJobOpts, repeat: { pattern: "*/15 * * * *" }, jobId: "abandoned-cart-sweep" }
  );
  await QUEUES.refillReminder.add(
    "refill-reminder-sweep",
    {},
    { ...defaultJobOpts, repeat: { pattern: "0 9 * * *" }, jobId: "refill-reminder-sweep" }
  );
  await QUEUES.subscriptions.add(
    "precharge-alerts",
    { kind: "precharge" },
    { ...defaultJobOpts, repeat: { pattern: "0 * * * *" }, jobId: "subs-precharge" }
  );
  await QUEUES.subscriptions.add(
    "process-due",
    { kind: "process" },
    { ...defaultJobOpts, repeat: { pattern: "30 * * * *" }, jobId: "subs-process" }
  );
  await QUEUES.consultFollowUp.add(
    "follow-up-sweep",
    {},
    { ...defaultJobOpts, repeat: { pattern: "0 10 * * *" }, jobId: "consult-followup-sweep" }
  );
  await QUEUES.inventory.add(
    "release-expired",
    {},
    { ...defaultJobOpts, repeat: { pattern: "*/5 * * * *" }, jobId: "inventory-release" }
  );
  await QUEUES.sitemap.add(
    "rebuild",
    {},
    { ...defaultJobOpts, repeat: { pattern: "0 3 * * *" }, jobId: "sitemap-rebuild" }
  );
}
