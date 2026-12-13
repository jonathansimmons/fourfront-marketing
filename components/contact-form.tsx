"use client";

import { useState } from "react";
import { practices } from "@/lib/content";

const interests = [...practices.flatMap((p) => p.services.map((s) => s.name)), "Not sure yet"];

type State = "idle" | "sending" | "sent" | "error";

// Preview deployments (e.g. on Vercel) have no Netlify Forms backend.
const DEMO = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_DEMO_FORM === "1";

// Submits to Netlify Forms; the matching static form lives in public/__forms.html.
export function ContactForm() {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = new FormData(e.currentTarget);
    const body = new URLSearchParams();
    data.forEach((v, k) => body.append(k, String(v)));
    try {
      if (DEMO) {
        console.info("[contact] preview mode, not sent:", Object.fromEntries(body));
        await new Promise((r) => setTimeout(r, 600));
      } else {
        const res = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
        if (!res.ok) throw new Error(String(res.status));
      }
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="leaf-r flex min-h-[32rem] flex-col justify-center bg-gold p-10 text-ink sm:p-14" role="status">
        <p className="eyebrow">Message received</p>
        <p className="display mt-4 text-5xl leading-none">Thank you. Your journey starts here.</p>
        <p className="mt-6 max-w-md text-lg text-ink/75">We’ll be in touch soon to set up a conversation.</p>
        {DEMO && <p className="eyebrow mt-8 text-ink/60">Preview site: this message was not sent.</p>}
      </div>
    );
  }

  return (
    <form name="contact" onSubmit={onSubmit} className="leaf-r bg-bone p-6 text-ink shadow-2xl shadow-black/30 sm:p-10">
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Don’t fill this out: <input name="bot-field" />
        </label>
      </p>

      <fieldset>
        <legend className="display text-2xl">What can we help with?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {interests.map((i) => (
            <label key={i} className="cursor-pointer">
              <input type="checkbox" name="interest" value={i} className="peer sr-only" />
              <span className="inline-block rounded-full border border-ink/15 px-4 py-2 text-sm transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bone peer-focus-visible:ring-2 peer-focus-visible:ring-gold hover:border-ink/40">
                {i}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Organization" name="organization" autoComplete="organization" />
        <Field label="Website" name="website" type="url" autoComplete="url" placeholder="https://" />
      </div>
      <label className="mt-5 block">
        <span className="text-sm font-medium text-ink/70">Where are you trying to go?</span>
        <textarea name="message" required rows={5} className="mt-2 w-full resize-y rounded-xl border border-ink/15 bg-white/70 px-4 py-3 outline-none transition focus:border-ink focus:bg-white" placeholder="The project, the goal, the timeline, the budget range: whatever you know so far." />
      </label>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink/55" aria-live="polite">
          {state === "error" ? <span className="text-coral">Something went wrong. Please try again.</span> : "We never share your details."}
        </p>
        <button type="submit" disabled={state === "sending"} className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-semibold text-bone transition hover:bg-navy disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send message"}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </form>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink/70">
        {label}
        {props.required && <span className="text-coral"> *</span>}
      </span>
      <input {...props} className="mt-2 w-full rounded-xl border border-ink/15 bg-white/70 px-4 py-3 outline-none transition focus:border-ink focus:bg-white" />
    </label>
  );
}
