import { requireEnv, type Subscriber } from "./shared";

/** Posts to the Google Apps Script web app described in the README. */
export async function addToSheets({ email, source }: Subscriber) {
  const res = await fetch(requireEnv("SHEETS_WEBHOOK_URL"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: requireEnv("SHEETS_WEBHOOK_SECRET"), email, source }),
    redirect: "follow",
  });
  const text = await res.text();
  if (!res.ok || !text.includes('"ok":true')) throw new Error(`Sheets ${res.status}: ${text.slice(0, 200)}`);
}
