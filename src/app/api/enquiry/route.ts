import type { NextRequest } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";

// Note: route handlers run on the Node.js runtime by default (nodemailer needs
// it), and POST handlers always run at request time. With `cacheComponents` on,
// explicit `runtime`/`dynamic` segment configs are disallowed, so we omit them.

/** Friendlier labels for known field keys; unknown keys fall back to the key. */
const LABELS: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  journey: "Journey",
  dates: "Travel dates",
  departure: "Departure date",
  travellers: "Travellers",
  persons: "Number of passengers",
  from: "Travelling from",
  type: "Inquiry type",
  code: "Country code",
  special: "Special request",
  message: "Message",
};

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function label(key: string): string {
  return LABELS[key] ?? key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, " ");
}

let cached: Transporter | null = null;

/**
 * Build the mail transport from env vars:
 *  - SMTP_HOST set        → authenticated SMTP (host/port/user/pass).
 *  - production, no SMTP   → the server's local MTA (cPanel Exim) via sendmail;
 *                            no credentials needed since we run on that box.
 *  - dev, no SMTP          → jsonTransport: nothing is sent, so the form flow
 *                            can be exercised locally without a mail server.
 */
function transporter(): Transporter {
  if (cached) return cached;
  const host = process.env.SMTP_HOST;
  if (host) {
    const port = Number(process.env.SMTP_PORT || 587);
    cached = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    });
  } else if (process.env.NODE_ENV !== "production") {
    cached = nodemailer.createTransport({ jsonTransport: true });
  } else {
    cached = nodemailer.createTransport({
      sendmail: true,
      newline: "unix",
      path: process.env.SENDMAIL_PATH || "/usr/sbin/sendmail",
    });
  }
  return cached;
}

export async function POST(req: NextRequest): Promise<Response> {
  let data: Record<string, unknown>;
  try {
    data = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot — a real user never fills this hidden field. Pretend success.
  if (typeof data._hp === "string" && data._hp.trim() !== "") {
    return Response.json({ ok: true });
  }

  // Cloudflare Turnstile — verified only when the secret is configured, so the
  // forms keep working until the keys are set up on the server.
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = typeof data.token === "string" ? data.token : "";
    if (!token) {
      return Response.json({ ok: false, error: "Please complete the captcha." }, { status: 400 });
    }
    try {
      const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret: turnstileSecret, response: token }),
      });
      const result = (await verify.json()) as { success?: boolean };
      if (!result.success) {
        return Response.json({ ok: false, error: "Captcha verification failed." }, { status: 400 });
      }
    } catch (err) {
      console.error("[enquiry] turnstile verify failed:", err);
      return Response.json({ ok: false, error: "Captcha check unavailable." }, { status: 502 });
    }
  }

  const source = typeof data._source === "string" && data._source ? data._source : "Website form";
  const rawFields =
    data.fields && typeof data.fields === "object" ? (data.fields as Record<string, unknown>) : {};

  // Keep only non-empty strings; cap length to limit abuse.
  const entries = Object.entries(rawFields)
    .filter(([, v]) => typeof v === "string" && v.trim() !== "")
    .map(([k, v]) => [k, (v as string).trim().slice(0, 2000)] as const);

  if (entries.length === 0) {
    return Response.json({ ok: false, error: "Empty submission" }, { status: 400 });
  }

  // Real cPanel mailboxes; overridable via env vars if they ever change.
  const to = process.env.ENQUIRY_TO || "info@sherytravels.co.uk";
  const from = process.env.ENQUIRY_FROM || "noreply@sherytravels.co.uk";

  const replyTo = entries.find(([k]) => k === "email")?.[1];

  // Merge the selected country code into the phone number for one tidy line.
  const codeVal = entries.find(([k]) => k === "code")?.[1];
  const rows = entries
    .filter(([k]) => k !== "code")
    .map(([k, v]) => (k === "phone" && codeVal ? (["phone", `${codeVal} ${v}`] as const) : ([k, v] as const)));

  const textBody =
    `New enquiry from the ${source}.\n\n` +
    rows.map(([k, v]) => `${label(k)}: ${v}`).join("\n") +
    `\n\n— Sent from sherytravels.co.uk`;

  const htmlBody =
    `<h2 style="font-family:Arial,sans-serif;color:#1a3e6e">New enquiry — ${esc(source)}</h2>` +
    `<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:4px 14px 4px 0;color:#555;vertical-align:top"><strong>${esc(
            label(k),
          )}</strong></td><td style="padding:4px 0;color:#111">${esc(v).replace(/\n/g, "<br>")}</td></tr>`,
      )
      .join("") +
    `</table><p style="font-family:Arial,sans-serif;font-size:12px;color:#999">Sent from sherytravels.co.uk</p>`;

  try {
    await transporter().sendMail({
      from: `Shery Travels Website <${from}>`,
      to,
      replyTo: replyTo || undefined,
      subject: `New enquiry — ${source}`,
      text: textBody,
      html: htmlBody,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[enquiry] send failed:", err);
    return Response.json({ ok: false, error: "Could not send" }, { status: 500 });
  }
}
