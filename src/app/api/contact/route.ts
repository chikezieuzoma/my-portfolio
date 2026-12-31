import { NextResponse } from "next/server";

// Best-effort limit per server instance. Add a shared store if spam becomes a problem.
const hits = new Map<string, number[]>();
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return fail("The form is not connected yet, so your message was not sent.", 503);

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const name = text(body?.name, 100).replace(/[\r\n]+/g, " ");
  const email = text(body?.email, 200);
  const message = text(body?.message, 4000);
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 20) return fail("Check your name, email and message.", 400);
  if (text(body?.company, 200) || Date.now() - Number(body?.startedAt) < 3000) return fail("That looked automated. Please wait a moment and try again.", 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const recent = (hits.get(ip) ?? []).filter((t) => Date.now() - t < 600_000);
  if (recent.length >= 3) return fail("Too many messages. Try again in a few minutes.", 429);
  hits.set(ip, [...recent, Date.now()]);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to,
      reply_to: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `${message}\n\n${name}\n${email}`,
    }),
  }).catch(() => null);
  if (!res?.ok) return fail("The email service did not accept your message.", 502);
  return NextResponse.json({ ok: true });
}
