/* eslint-disable no-console */
import { Worker, type ConnectionOptions } from "bullmq";
import { redis } from "../src/server/redis";
import { ensureScheduledJobs, QUEUES } from "../src/server/queue/index";
import {
  runAbandonedCart,
  runRefillReminders,
  runConsultFollowUps,
  runReleaseInventory,
  runSubscriptionsPrecharge,
  runSubscriptionsProcess,
  runSitemapRebuild,
} from "../src/server/queue/jobs";
import { logger } from "../src/server/logger";

const connection: ConnectionOptions = redis;
const concurrency = Number(process.env.WORKER_CONCURRENCY ?? 5);

void (async () => {
  await ensureScheduledJobs();
  logger.info("worker.boot");

  new Worker(
    QUEUES.abandonedCart.name,
    async () => runAbandonedCart(),
    { connection, concurrency }
  );
  new Worker(
    QUEUES.refillReminder.name,
    async () => runRefillReminders(),
    { connection, concurrency }
  );
  new Worker(
    QUEUES.consultFollowUp.name,
    async () => runConsultFollowUps(),
    { connection, concurrency }
  );
  new Worker(
    QUEUES.inventory.name,
    async () => runReleaseInventory(),
    { connection, concurrency: 2 }
  );
  new Worker(
    QUEUES.subscriptions.name,
    async (job) => {
      if (job.data?.kind === "precharge") return runSubscriptionsPrecharge();
      if (job.data?.kind === "process") return runSubscriptionsProcess();
    },
    { connection, concurrency: 2 }
  );
  new Worker(
    QUEUES.sitemap.name,
    async () => runSitemapRebuild(),
    { connection, concurrency: 1 }
  );
})().catch((err) => {
  logger.error({ err }, "worker.fatal");
  process.exit(1);
});
