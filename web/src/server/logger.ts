import pino from "pino";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  transport:
    process.env.NODE_ENV === "production"
      ? undefined
      : { target: "pino-pretty", options: { translateTime: "SYS:HH:MM:ss" } },
  redact: {
    paths: [
      "phone",
      "email",
      "password",
      "otp",
      "code",
      "address.line1",
      "address.line2",
      "razorpaySignature",
    ],
    remove: true,
  },
});
