import { NextResponse } from "next/server";
import { validateContact } from "@/lib/validation";

export const runtime = "nodejs";

// Best-effort in-memory rate limit (per server instance): 5 messages / 10 min / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many messages — please try again in a few minutes." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string) : "");
  const input = { name: str("name"), email: str("email"), subject: str("subject"), message: str("message") };

  // Honeypot filled → pretend success so bots learn nothing.
  if (str("website")) return NextResponse.json({ ok: true });

  const errors = validateContact(input);
  if (Object.keys(errors).length) return NextResponse.json({ error: Object.values(errors)[0], errors }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.error("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL are not set; message not delivered.");
    return NextResponse.json({ error: "The contact form isn't configured yet." }, { status: 503 });
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: input.email.trim(),
        subject: `[Portfolio] ${input.subject.trim()}`,
        text: `From: ${input.name.trim()} <${input.email.trim()}>\n\n${input.message.trim()}`,
        html: `<p><strong>${esc(input.name.trim())}</strong> &lt;${esc(input.email.trim())}&gt;</p><p style="white-space:pre-wrap">${esc(input.message.trim())}</p>`,
      }),
    });
    if (!r.ok) {
      console.error("[contact] Resend error", r.status, await r.text());
      return NextResponse.json({ error: "Couldn't send your message right now." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] send failed", e);
    return NextResponse.json({ error: "Couldn't send your message right now." }, { status: 502 });
  }
}
