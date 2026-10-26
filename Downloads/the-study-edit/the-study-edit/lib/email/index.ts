/**
 * Email capture. Choose a provider with EMAIL_PROVIDER in your environment:
 *   resend | mailchimp | sheets
 * Each provider file is small. To add another, write one function with the same shape.
 */
import { addToMailchimp } from "./mailchimp";
import { addToResend } from "./resend";
import { addToSheets } from "./sheets";
import type { Subscriber } from "./shared";

const providers = {
  resend: addToResend,
  mailchimp: addToMailchimp,
  sheets: addToSheets,
} satisfies Record<string, (s: Subscriber) => Promise<void>>;

export async function addSubscriber(subscriber: Subscriber) {
  const name = (process.env.EMAIL_PROVIDER ?? "") as keyof typeof providers;
  const add = providers[name];
  if (!add) {
    throw new Error(`EMAIL_PROVIDER must be one of: ${Object.keys(providers).join(", ")}. Got "${name}".`);
  }
  await add(subscriber);
}
