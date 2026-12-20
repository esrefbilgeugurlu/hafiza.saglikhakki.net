import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const ACCESS_TOKEN = "hafiza-adk-2026";
const DEFAULT_SMTP_USER = "esref@saglikhakki.net";
const DEFAULT_TARGET_EMAIL = "bilgi@saglikhakki.net";
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

const ipHits = new Map<string, number[]>();

interface FeedbackItem {
  label: string;
  url?: string;
}

interface FeedbackPayload {
  token?: unknown;
  locale?: unknown;
  name?: unknown;
  email?: unknown;
  items?: unknown;
  notes?: unknown;
  website?: unknown;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n<>"]/g, " ").replace(/\s+/g, " ").trim();
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: FeedbackPayload;
  try {
    body = (await request.json()) as FeedbackPayload;
  } catch {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  // Honeypot trap
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (typeof body.token !== "string" || body.token.trim() !== ACCESS_TOKEN) {
    return NextResponse.json({ error: "unauthorized" }, { status: 403 });
  }

  const locale = body.locale === "en" ? "en" : "tr";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const notes = typeof body.notes === "string" ? body.notes.trim() : "";

  if (
    name.length < 2 ||
    name.length > 160 ||
    email.length > 160 ||
    !isValidEmail(email) ||
    notes.length < 5 ||
    notes.length > 15000
  ) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  let items: FeedbackItem[] = [];
  if (body.items !== undefined) {
    if (!Array.isArray(body.items) || body.items.length > 20) {
      return NextResponse.json({ error: "invalid_input" }, { status: 400 });
    }
    items = body.items
      .filter(
        (item): item is { label: unknown; url?: unknown } =>
          typeof item === "object" && item !== null
      )
      .map((item) => ({
        label:
          typeof item.label === "string" ? item.label.trim().slice(0, 240) : "",
        url:
          typeof item.url === "string" &&
          /^https:\/\/hafiza\.saglikhakki\.net\//.test(item.url.trim())
            ? item.url.trim().slice(0, 300)
            : undefined,
      }))
      .filter((item) => item.label.length > 0);
  }

  const smtpPass = process.env.ADVISORY_SMTP_PASS || process.env.SMTP_PASS || "";
  const smtpUser =
    process.env.ADVISORY_SMTP_USER || process.env.SMTP_USER || DEFAULT_SMTP_USER;
  const targetEmail = process.env.ADVISORY_FEEDBACK_TO || DEFAULT_TARGET_EMAIL;

  if (!smtpPass) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const cleanName = sanitizeHeader(name);
  const firstItemLabel =
    items.length > 0
      ? sanitizeHeader(items[0].label).slice(0, 80) +
        (items.length > 1 ? ` (+${items.length - 1})` : "")
      : locale === "tr"
        ? "Genel Değerlendirme"
        : "General Review";
  const subject = `[Tıbbın Hafızası · Danışma] ${cleanName} — ${firstItemLabel}`;
  const submittedAt = new Date().toISOString();

  const textItems =
    items.length > 0
      ? items
          .map((item) =>
            item.url ? `- ${item.label}\n  ${item.url}` : `- ${item.label}`
          )
          .join("\n")
      : locale === "tr"
        ? "- Genel değerlendirme"
        : "- General review";

  const text = [
    "Tıbbın Hafızası / Memory of Medicine — Danışma Geri Bildirimi",
    "--------------------------------------------------------------",
    `Tarih (UTC): ${submittedAt}`,
    `Dil: ${locale.toUpperCase()}`,
    `Ad Soyad: ${name}`,
    `E-posta: ${email}`,
    "",
    "İlgili Vaka / Bölüm:",
    textItems,
    "",
    "Geri Bildirim:",
    notes,
  ].join("\n");

  const htmlItems =
    items.length > 0
      ? items
          .map((item) =>
            item.url
              ? `<li style="margin:4px 0;"><strong>${escapeHtml(item.label)}</strong><br><a href="${escapeHtml(item.url)}" style="color:#13294B;font-size:12px;">${escapeHtml(item.url)}</a></li>`
              : `<li style="margin:4px 0;">${escapeHtml(item.label)}</li>`
          )
          .join("")
      : `<li>${locale === "tr" ? "Genel değerlendirme" : "General review"}</li>`;

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#1C1B18;max-width:640px;margin:0 auto;line-height:1.5;">
      <div style="border-bottom:3px solid #13294B;padding-bottom:10px;margin-bottom:16px;">
        <div style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#8C2D2D;font-weight:600;">
          Tıbbın Hafızası · Akademik Danışma Geri Bildirimi
        </div>
        <div style="font-size:18px;font-weight:600;color:#13294B;margin-top:4px;">
          ${escapeHtml(name)}
        </div>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px;">
        <tr>
          <td style="padding:4px 0;color:#524E46;width:120px;">E-posta:</td>
          <td style="padding:4px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#13294B;">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#524E46;">Dil:</td>
          <td style="padding:4px 0;">${locale.toUpperCase()}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#524E46;">Tarih (UTC):</td>
          <td style="padding:4px 0;">${escapeHtml(submittedAt)}</td>
        </tr>
      </table>
      <div style="margin-bottom:16px;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#524E46;font-weight:600;margin-bottom:6px;">
          İlgili Vaka / Bölüm
        </div>
        <ul style="margin:0;padding-left:18px;font-size:13px;">
          ${htmlItems}
        </ul>
      </div>
      <div style="background:#FAF8F3;border:1px solid #D6D0C4;border-left:3px solid #13294B;border-radius:4px;padding:14px 16px;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#524E46;font-weight:600;margin-bottom:6px;">
          Geri Bildirim
        </div>
        <div style="white-space:pre-wrap;font-size:14px;color:#1C1B18;">${escapeHtml(notes)}</div>
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Tıbbın Hafızası · Danışma Arayüzü" <${smtpUser}>`,
      to: targetEmail,
      replyTo: `${cleanName} <${email}>`,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(
      "advisory-feedback send error:",
      err instanceof Error ? err.message : "unknown"
    );
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}
