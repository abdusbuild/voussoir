"use server";

import { headers } from "next/headers";
import {
  CONTACT_FIELDS,
  validateEnquiry,
  type ContactField,
  type ContactValues,
} from "@/lib/contact";

export type ContactState = {
  ok: boolean;
  message: string;
  // Counts submissions, so the form can remount even if an error repeats.
  attempt: number;
  // The field an error is about, and everything typed, to refill the form.
  field?: ContactField;
  values?: ContactValues;
};

const THANKS = "Thank you. We have your message.";

// Best-effort limit per server instance: 5 enquiries per IP per 10 minutes.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const recentByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (recentByIp.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    recentByIp.set(ip, recent);
    return true;
  }
  recent.push(now);
  recentByIp.set(ip, recent);
  return false;
}

const FALLBACK =
  "Please email us at info@voussoir.in or call +91 93196 88233 instead.";

export async function sendEnquiry(
  prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const attempt = (Number(prevState?.attempt) || 0) + 1;
  // Browsers send line breaks as CRLF but count them as one character.
  const read = (key: string) => {
    const raw = formData.get(key);
    return typeof raw === "string" ? raw.replace(/\r\n/g, "\n").trim() : "";
  };

  // Honeypot filled: pretend it worked so the bot learns nothing.
  if (read("company")) return { ok: true, message: THANKS, attempt };

  const values = Object.fromEntries(
    CONTACT_FIELDS.map((field) => [field, read(field)]),
  ) as ContactValues;

  const result = validateEnquiry(values);
  if (!result.ok) {
    return { ok: false, message: result.message, field: result.field, attempt, values };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) {
    return {
      ok: false,
      message: `You've sent several messages in a short time. ${FALLBACK}`,
      attempt,
      values,
    };
  }

  try {
    await deliver(result.enquiry);
  } catch (err) {
    console.error("[contact] failed to send enquiry:", err);
    return {
      ok: false,
      message: `Sorry, your message couldn't be sent. ${FALLBACK}`,
      attempt,
      values,
    };
  }

  return { ok: true, message: THANKS, attempt };
}

async function deliver(enquiry: Omit<ContactValues, "consent">) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "info@voussoir.in";

  if (!apiKey || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY/CONTACT_FROM_EMAIL not set — enquiry logged only:", enquiry);
      return;
    }
    throw new Error("RESEND_API_KEY and CONTACT_FROM_EMAIL must be set in production");
  }

  // Strip line breaks so user input can't add headers via the subject.
  const subjectName = enquiry.name.replace(/[\r\n]+/g, " ");

  const text = [
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Email: ${enquiry.email || "not given"}`,
    `City: ${enquiry.city || "not given"}`,
    `Project type: ${enquiry.type}`,
    "",
    enquiry.msg || "No message.",
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      ...(enquiry.email && { reply_to: enquiry.email }),
      subject: `New enquiry: ${enquiry.type} — ${subjectName}`,
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  }
}
