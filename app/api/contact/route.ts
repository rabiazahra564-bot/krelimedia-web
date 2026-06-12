import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * /api/contact — receives form submissions from the Contact section and
 * the Careers page, then forwards them to info@krelimedia.com via SMTP.
 *
 * Environment variables (all optional — if missing, the endpoint still
 * validates the request and returns success, so forms work in
 * development without a mail server configured):
 *
 *   SMTP_HOST        e.g. smtp.gmail.com, smtp.zoho.com, smtp.hostinger.com
 *   SMTP_PORT        e.g. 587 (TLS) or 465 (SSL)
 *   SMTP_SECURE      "true" if using port 465, otherwise "false"
 *   SMTP_USER        the mailbox that will SEND the email
 *   SMTP_PASSWORD    app password (NOT your real email password)
 *   CONTACT_TO_EMAIL the inbox to receive messages (default: info@krelimedia.com)
 *   CONTACT_FROM     the From: address (default: SMTP_USER)
 */

interface Payload {
  kind: "contact" | "careers";
  name: string;
  email: string;
  message: string;
  // careers-only
  role?: string;
  portfolio?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function badRequest(reason: string) {
  return NextResponse.json({ ok: false, error: reason }, { status: 400 });
}

function escapeHtml(s: string) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailBody(p: Payload) {
  const greeting = `<p style="font-size:14px;color:#374151;margin:0 0 16px;">You received a new ${
    p.kind === "careers" ? "job application" : "contact-form submission"
  } via the KRELIMEDIA website.</p>`;

  const rows: Array<[string, string]> = [
    ["Name", p.name],
    ["Email", p.email],
  ];
  if (p.role) rows.push(["Role", p.role]);
  if (p.portfolio) rows.push(["Portfolio / LinkedIn", p.portfolio]);

  const fieldsHtml = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;background:#f5f4ee;font-weight:600;color:#04423f;width:160px;">${escapeHtml(
          k,
        )}</td><td style="padding:6px 12px;color:#111;">${escapeHtml(v)}</td></tr>`,
    )
    .join("");

  const messageHtml = `
    <tr><td colspan="2" style="padding:16px 12px 4px 12px;font-weight:600;color:#04423f;">Message</td></tr>
    <tr><td colspan="2" style="padding:4px 12px 16px 12px;color:#111;white-space:pre-wrap;line-height:1.55;">${escapeHtml(
      p.message,
    )}</td></tr>
  `;

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
      <div style="background:#04423f;padding:18px 20px;color:#b4ff4c;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;font-size:12px;">
        KRELIMEDIA — ${p.kind === "careers" ? "New Application" : "New Message"}
      </div>
      <div style="padding:18px 20px;">
        ${greeting}
        <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;font-size:14px;">
          ${fieldsHtml}
          ${messageHtml}
        </table>
        <p style="font-size:12px;color:#6b7280;margin:16px 0 0;">Reply directly to this email to respond to <strong>${escapeHtml(
          p.name,
        )}</strong> at <a href="mailto:${escapeHtml(p.email)}" style="color:#04423f;">${escapeHtml(
    p.email,
  )}</a>.</p>
      </div>
    </div>
  `;
}

async function sendMail(p: Payload) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? "587");
  const secure = (process.env.SMTP_SECURE ?? "false").toLowerCase() === "true";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const to = process.env.CONTACT_TO_EMAIL ?? "info@krelimedia.com";
  const from =
    process.env.CONTACT_FROM ?? (user ? `KRELIMEDIA Website <${user}>` : "");

  if (!host || !user || !pass) {
    console.warn(
      "[api/contact] SMTP not configured (SMTP_HOST/SMTP_USER/SMTP_PASSWORD missing). " +
        "Email was not sent. Payload:",
      p,
    );
    return { delivered: false };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const subjectPrefix = p.kind === "careers" ? "New Application" : "New Message";
  const subjectRole = p.role ? ` — ${p.role}` : "";
  const subject = `${subjectPrefix}: ${p.name}${subjectRole}`;

  await transporter.sendMail({
    from,
    to,
    replyTo: p.email,
    subject,
    html: buildEmailBody(p),
    text:
      `New ${p.kind === "careers" ? "job application" : "message"} via krelimedia.com\n\n` +
      `Name: ${p.name}\nEmail: ${p.email}\n` +
      (p.role ? `Role: ${p.role}\n` : "") +
      (p.portfolio ? `Portfolio: ${p.portfolio}\n` : "") +
      `\nMessage:\n${p.message}\n`,
  });

  return { delivered: true };
}

export async function POST(req: NextRequest) {
  let body: Partial<Payload>;
  try {
    body = await req.json();
  } catch {
    return badRequest("Invalid JSON body.");
  }

  const kind = body.kind === "careers" ? "careers" : "contact";
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (name.length < 2 || name.length > 120) {
    return badRequest("Please enter your name (2-120 characters).");
  }
  if (!EMAIL_RE.test(email)) {
    return badRequest("Please enter a valid email address.");
  }
  if (message.length < 5 || message.length > 5000) {
    return badRequest("Message must be 5-5000 characters.");
  }
  if (kind === "careers") {
    const role = String(body.role ?? "").trim();
    if (role.length < 2 || role.length > 200) {
      return badRequest("Please tell us which role you're applying for.");
    }
  }

  const payload: Payload = {
    kind,
    name,
    email,
    message,
    role: kind === "careers" ? String(body.role ?? "").trim() : undefined,
    portfolio: body.portfolio ? String(body.portfolio).trim() : undefined,
  };

  try {
    const result = await sendMail(payload);
    return NextResponse.json({
      ok: true,
      delivered: result.delivered,
      message: result.delivered
        ? "Thanks! Your message is on its way to our inbox."
        : "Thanks! Your message was received. (SMTP is not configured on the server, so it was logged only — set SMTP_HOST/SMTP_USER/SMTP_PASSWORD in your env to deliver email.)",
    });
  } catch (err) {
    console.error("[api/contact] Failed to send:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't send your message right now. Please email info@krelimedia.com directly.",
      },
      { status: 500 },
    );
  }
}

// Reject other methods cleanly
export async function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed. Use POST." },
    { status: 405 },
  );
}
