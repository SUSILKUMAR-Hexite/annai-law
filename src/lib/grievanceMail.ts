import nodemailer from "nodemailer";
import { COMMITTEES, GRIEVANCE_CATEGORIES, GRIEVANCE_LIMITS as L, type CommitteeKey } from "./grievanceCategories";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DEFAULT_TO = "law@annaicollege.com";

export type Grievance = {
  category: string;
  categoryLabel: string;
  committee: CommitteeKey;
  subject: string;
  description: string;
  anonymous: boolean;
  name: string;
  registerNo: string;
  email: string;
  phone: string;
};

const clean = (v: unknown, max: number) =>
  String(v ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);

export function validateGrievance(body: Record<string, unknown>): { ok: true; g: Grievance } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const cat = GRIEVANCE_CATEGORIES.find((c) => c.id === body.category);
  if (!cat) errors.category = "Please choose a category";
  const subject = clean(body.subject, L.subject).replace(/\s+/g, " ");
  if (!subject) errors.subject = "Please enter a subject";
  const description = clean(body.description, L.description);
  if (description.length < 20) errors.description = "Please describe the grievance (at least 20 characters)";
  const anonymous = body.anonymous === true;
  const email = anonymous ? "" : clean(body.email, L.email).toLowerCase();
  const phone = anonymous ? "" : clean(body.phone, L.phone).replace(/[^\d+\s-]/g, "");
  if (email && !EMAIL_RE.test(email)) errors.email = "Please enter a valid email address";
  if (phone && phone.replace(/\D/g, "").length < 10) errors.phone = "Please enter a valid phone number";
  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    g: {
      category: cat!.id,
      categoryLabel: cat!.label,
      committee: cat!.committee,
      subject,
      description,
      anonymous,
      name: anonymous ? "" : clean(body.name, L.name),
      registerNo: anonymous ? "" : clean(body.registerNo, L.registerNo),
      email,
      phone,
    },
  };
}

/** Recipient for a committee: GRIEVANCE_EMAIL_<KEY>, else GRIEVANCE_EMAIL_TO, else the college address. */
export function recipientFor(committee: CommitteeKey): string {
  return process.env[`GRIEVANCE_EMAIL_${committee}`] || process.env.GRIEVANCE_EMAIL_TO || DEFAULT_TO;
}

export function referenceNumber(d = new Date()): string {
  const ymd = d.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(3)), (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `GRV-${ymd}-${rand}`;
}

export const mailConfigured = () => !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendGrievanceMail(g: Grievance, ref: string) {
  const committee = COMMITTEES[g.committee];
  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const rows: [string, string][] = [
    ["Reference", ref],
    ["Received", when],
    ["Category", g.categoryLabel],
    ["Handled by", committee],
    ["Subject", g.subject],
    ["Submitted by", g.anonymous ? "Anonymous" : g.name || "(name not given)"],
    ...(!g.anonymous
      ? ([
          ["Register No.", g.registerNo || "-"],
          ["Email", g.email || "-"],
          ["Phone", g.phone || "-"],
        ] as [string, string][])
      : []),
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nGrievance:\n${g.description}\n`;
  const html = `<div style="font-family:Arial,sans-serif;color:#1B315B">
<h2 style="margin:0 0 12px">New student grievance (${esc(ref)})</h2>
<table cellpadding="6" style="border-collapse:collapse;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="font-weight:bold;border:1px solid #E5E0D8;background:#FAF8F5">${esc(k)}</td><td style="border:1px solid #E5E0D8">${esc(v)}</td></tr>`)
    .join("")}</table>
<h3 style="margin:16px 0 6px">Grievance</h3>
<div style="white-space:pre-wrap;font-size:14px;border-left:3px solid #C5A059;padding:8px 12px;background:#FAF8F5">${esc(g.description)}</div>
<p style="font-size:12px;color:#64748B">Sent from the Student Grievance form on the Annai College of Law website. Please keep this confidential.</p></div>`;

  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  await transport.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to: recipientFor(g.committee),
    ...(g.email ? { replyTo: g.email } : {}),
    subject: `[Grievance ${ref}] ${g.categoryLabel}: ${g.subject}`,
    text,
    html,
  });
}
