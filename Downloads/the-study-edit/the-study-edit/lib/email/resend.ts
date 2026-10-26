import { requireEnv, type Subscriber } from "./shared";

const API = "https://api.resend.com";

/** Creates a contact in Resend and, if RESEND_SEGMENT_ID is set, adds it to that segment. */
export async function addToResend({ email }: Subscriber) {
  const headers = {
    Authorization: `Bearer ${requireEnv("RESEND_API_KEY")}`,
    "Content-Type": "application/json",
  };

  const created = await fetch(`${API}/contacts`, {
    method: "POST",
    headers,
    body: JSON.stringify({ email, unsubscribed: false }),
  });
  if (!created.ok) {
    const body = await created.text();
    // Signing up twice is fine.
    if (!/already exists/i.test(body)) throw new Error(`Resend ${created.status}: ${body}`);
  }

  const segment = process.env.RESEND_SEGMENT_ID;
  if (segment) {
    const added = await fetch(`${API}/contacts/${encodeURIComponent(email)}/segments/${segment}`, {
      method: "POST",
      headers,
    });
    if (!added.ok) throw new Error(`Resend segment ${added.status}: ${await added.text()}`);
  }
}
