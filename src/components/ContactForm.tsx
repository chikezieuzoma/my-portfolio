"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = { kind: "idle" | "sending" | "sent" | "draft" | "error"; text?: string };

export default function ContactForm({ enabled }: { enabled: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [startedAt, setStartedAt] = useState(0);
  const canSend = enabled || Boolean(profile.email);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found: Errors = {};
    if (data.name.trim().length < 2) found.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) found.email = "Enter an email address like name@company.com.";
    if (data.message.trim().length < 20) found.message = "Write at least 20 characters about your project or role.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement).focus();
      setStatus({ kind: "idle" });
      return;
    }

    if (!enabled) {
      if (!profile.email) {
        setStatus({ kind: "error", text: "This form is not connected yet, so your message was not sent. Please use LinkedIn or phone." });
        return;
      }
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ kind: "draft", text: `Your email app should open with a draft. It is not sent until you send it there. If nothing opened, write to ${profile.email}.` });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, startedAt }) });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error);
      form.reset();
      setStatus({ kind: "sent", text: "Message sent. I will reply to the email address you gave." });
    } catch (err) {
      const reason = err instanceof Error && err.message ? err.message : "Your message was not sent.";
      setStatus({ kind: "error", text: `${reason} You can also reach me on LinkedIn.` });
    }
  }

  const field = "mt-2 w-full rounded border border-line bg-graphite p-3 text-base aria-[invalid=true]:border-[#ff8f8f]";
  const props = (name: keyof Errors) => ({ id: name, name, "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-error` : undefined, className: field });
  const error = (name: keyof Errors) => errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-[#ffaaaa]">{errors[name]}</p>;

  return (
    <form noValidate onSubmit={submit} onFocus={() => startedAt || setStartedAt(Date.now())} className="relative space-y-5 overflow-hidden p-1">
      <div><label htmlFor="name">Name</label><input {...props("name")} autoComplete="name" maxLength={100} />{error("name")}</div>
      <div><label htmlFor="email">Email</label><input {...props("email")} type="email" autoComplete="email" maxLength={200} />{error("email")}</div>
      <div><label htmlFor="message">Message</label><textarea {...props("message")} rows={5} maxLength={4000} />{error("message")}</div>
      {/* Honeypot: hidden from people, often filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px]"><label htmlFor="company">Company website</label><input id="company" name="company" tabIndex={-1} autoComplete="off" /></div>
      <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary w-full disabled:opacity-60">
        {status.kind === "sending" ? "Sending…" : enabled || !canSend ? "Send message" : "Open email draft"}
      </button>
      <p role="status" className={status.kind === "error" ? "text-[#ffaaaa]" : "text-lime"}>{status.text}</p>
    </form>
  );
}
