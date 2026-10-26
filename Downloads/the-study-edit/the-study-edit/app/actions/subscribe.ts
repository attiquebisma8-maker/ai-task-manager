"use server";

import { z } from "zod";
import { addSubscriber } from "@/lib/email";

export type SubscribeState = { status: "idle" | "success" | "error"; message: string };

const MIN_FILL_TIME_MS = 1500;
const SUCCESS: SubscribeState = {
  status: "success",
  message: "You're on the list. We'll email you when something new is ready.",
};

const emailSchema = z.email().max(254);

async function verifyTurnstile(token: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Turnstile not configured, rely on honeypot + timing.
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
  });
  const data = (await res.json()) as { success: boolean };
  return data.success;
}

export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  // 1. Honeypot filled in, or submitted faster than a person could: pretend it worked.
  if (formData.get("company")) return SUCCESS;
  const renderedAt = Number(formData.get("renderedAt"));
  if (!renderedAt) {
    return { status: "error", message: "Please turn on JavaScript and try again." };
  }
  if (Date.now() - renderedAt < MIN_FILL_TIME_MS) return SUCCESS;

  // 2. Validate the address.
  const email = emailSchema.safeParse(String(formData.get("email") ?? "").trim().toLowerCase());
  if (!email.success) return { status: "error", message: "Please enter a valid email address." };

  // 3. Turnstile, if you've set it up.
  const token = String(formData.get("cf-turnstile-response") ?? "");
  if (!(await verifyTurnstile(token))) {
    return { status: "error", message: "We couldn't confirm you're not a bot. Please try again." };
  }

  const rawSource = String(formData.get("source") ?? "");
  const source = /^[a-z0-9:-]{1,60}$/.test(rawSource) ? rawSource : "unknown";

  try {
    await addSubscriber({ email: email.data, source });
    return SUCCESS;
  } catch (err) {
    console.error("[subscribe]", err);
    return { status: "error", message: "Something went wrong on our side. Please try again in a minute." };
  }
}
