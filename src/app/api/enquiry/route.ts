import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, subject, message } = body || {};

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Required fields: name, phone, email, message" },
        { status: 400 }
      );
    }

    const enquiry = await (prisma as any).contactEnquiry.create({
      data: {
        name,
        phone,
        email,
        subject: subject || "General Admission Enquiry",
        message,
        status: "UNREAD",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully! Our desk will contact you soon.",
      enquiry,
    });
  } catch (error: any) {
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to submit enquiry" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const enquiries = await (prisma as any).contactEnquiry.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, count: enquiries.length, data: enquiries });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to fetch enquiries" },
      { status: 500 }
    );
  }
}
