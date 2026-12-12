import { NextResponse } from "next/server";
import { clientIp, rateLimited } from "@/lib/blog/http";
import { mailConfigured, referenceNumber, sendGrievanceMail, validateGrievance } from "@/lib/grievanceMail";

export const dynamic = "force-dynamic";

const FALLBACK =
  "Online submission is not available right now. Please email your grievance to law@annaicollege.com or hand it to the Principal's office.";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request" }, { status: 400 });
  }
  // Honeypot: pretend success for bots.
  if (String(body?.website ?? "").trim()) return NextResponse.json({ success: true, reference: referenceNumber() }, { status: 201 });

  if (rateLimited(`grievance:${clientIp(req)}`, 5, 60 * 60 * 1000)) {
    return NextResponse.json({ success: false, message: "Too many submissions from this connection. Please try again later." }, { status: 429 });
  }

  const v = validateGrievance(body);
  if (!v.ok) return NextResponse.json({ success: false, message: Object.values(v.errors)[0], errors: v.errors }, { status: 400 });

  const ref = referenceNumber();
  if (!mailConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[grievance] SMTP not configured; not emailed (dev only). ${ref}`, { ...v.g, description: `${v.g.description.length} chars` });
      return NextResponse.json({ success: true, reference: ref, devNotice: "Email is not configured on this computer, so nothing was sent." }, { status: 201 });
    }
    console.error("[grievance] SMTP is not configured");
    return NextResponse.json({ success: false, message: FALLBACK }, { status: 503 });
  }
  try {
    await sendGrievanceMail(v.g, ref);
  } catch (e) {
    console.error("[grievance] email failed:", e);
    return NextResponse.json({ success: false, message: FALLBACK }, { status: 502 });
  }
  return NextResponse.json({ success: true, reference: ref }, { status: 201 });
}
