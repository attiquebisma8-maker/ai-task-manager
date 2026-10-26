"use client";

import Script from "next/script";
import { useActionState, useEffect, useId, useRef, useState } from "react";
import { subscribe, type SubscribeState } from "@/app/actions/subscribe";
import { buttonClass } from "./button";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

const initial: SubscribeState = { status: "idle", message: "" };

export function EmailSignup({ source, label = "Notify me" }: { source: string; label?: string }) {
  const [state, action, pending] = useActionState(subscribe, initial);
  const [email, setEmail] = useState("");
  const mountedAt = useRef(0);
  const id = useId();

  // Recorded in the browser so the server can tell how long the form was open (bots submit instantly).
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  const submit = (formData: FormData) => {
    formData.set("renderedAt", String(mountedAt.current));
    action(formData);
  };

  // A Turnstile token can only be used once, so get a fresh one after a failed attempt.
  useEffect(() => {
    if (state.status === "error") window.turnstile?.reset();
  }, [state]);

  if (state.status === "success") {
    return (
      <p role="status" className="rounded-lg border border-line bg-bg px-4 py-3 text-sm">
        {state.message}
      </p>
    );
  }

  return (
    <form action={submit} className="max-w-md" noValidate>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@university.edu"
          aria-invalid={state.status === "error" || undefined}
          aria-describedby={state.status === "error" ? `${id}-msg` : undefined}
          className="min-h-12 w-full flex-1 rounded-full border border-fg/25 bg-bg px-5 text-base placeholder:text-muted/80 focus-visible:border-accent"
        />
        <button type="submit" disabled={pending} className={buttonClass("primary", "min-h-12 shrink-0")}>
          {pending ? "Sending…" : label}
        </button>
      </div>

      {/* Honeypot: hidden from people and screen readers, bots tend to fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="source" value={source} />

      {turnstileSiteKey && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile mt-3" data-sitekey={turnstileSiteKey} data-size="flexible" />
        </>
      )}

      <p id={`${id}-msg`} aria-live="polite" className="mt-2 min-h-5 text-sm text-accent">
        {state.status === "error" ? state.message : ""}
      </p>
    </form>
  );
}
