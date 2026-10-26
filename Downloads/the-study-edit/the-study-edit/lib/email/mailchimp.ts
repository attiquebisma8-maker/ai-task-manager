import { createHash } from "node:crypto";
import { requireEnv, type Subscriber } from "./shared";

/** Adds or updates a member. Existing subscribers are left as they are. */
export async function addToMailchimp({ email, source }: Subscriber) {
  const key = requireEnv("MAILCHIMP_API_KEY");
  const list = requireEnv("MAILCHIMP_AUDIENCE_ID");
  const dc = key.split("-").pop(); // keys end in the data centre, e.g. "-us21"
  const hash = createHash("md5").update(email).digest("hex");

  const res = await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${list}/members/${hash}`, {
    method: "PUT",
    headers: {
      Authorization: `Basic ${Buffer.from(`anystring:${key}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    // Use "pending" instead of "subscribed" if you want double opt-in.
    body: JSON.stringify({ email_address: email, status_if_new: "subscribed", tags: [source] }),
  });
  if (!res.ok) throw new Error(`Mailchimp ${res.status}: ${await res.text()}`);
}
