"use client";

import { useId, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { profile } from "@/content/profile";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success"; text: string } | { kind: "error"; text: string };

/**
 * Accessible contact form.
 * - If NEXT_PUBLIC_FORM_ENDPOINT is set (e.g. a Formspree/Basin URL), the message is POSTed there.
 * - Otherwise it opens the visitor's email client with the message pre-filled (works with no backend).
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export function ContactForm() {
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company")) return; // honeypot

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Please write a message of at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = (["name", "email", "message"] as const).find((k) => next[k]);
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (ENDPOINT) {
      setStatus({ kind: "sending" });
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error("bad status");
        form.reset();
        setStatus({ kind: "success", text: "Thanks — your message has been sent." });
      } catch {
        setStatus({
          kind: "error",
          text: `Something went wrong. Please email me directly at ${profile.email}.`,
        });
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus({
      kind: "success",
      text: "Your email app should now open with the message ready to send. If it didn’t, email me directly.",
    });
  }

  const field = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 md:p-9" aria-label="Contact form">
      <div>
        <label htmlFor={`${uid}-name`} className="field-label">
          Name
        </label>
        <input id={`${uid}-name`} name="name" autoComplete="name" required className="input" {...field("name")} />
        {errors.name ? (
          <p id={`${uid}-name-err`} className="mt-1.5 text-sm text-[var(--danger)]">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor={`${uid}-email`} className="field-label">
          Email
        </label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          className="input"
          {...field("email")}
        />
        {errors.email ? (
          <p id={`${uid}-email-err`} className="mt-1.5 text-sm text-[var(--danger)]">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor={`${uid}-message`} className="field-label">
          Message
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          required
          className="input resize-y"
          {...field("message")}
        />
        {errors.message ? (
          <p id={`${uid}-message-err`} className="mt-1.5 text-sm text-[var(--danger)]">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* honeypot — hidden from people and assistive tech */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send message"} <Send className="btn-icon size-4" aria-hidden="true" />
        </button>
        <p role="status" aria-live="polite" className={`text-sm ${status.kind === "error" ? "text-[var(--danger)]" : "text-muted"}`}>
          {status.kind === "success" || status.kind === "error" ? status.text : ""}
        </p>
      </div>
    </form>
  );
}
