import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, course, refId: customRef } = body || {};

    if (!fullName || !phone || !email || !course) {
      return NextResponse.json(
        { success: false, message: "Missing required fields (fullName, phone, email, course)" },
        { status: 400 }
      );
    }

    const refId = customRef || "ACL-2026-" + Math.floor(10000 + Math.random() * 90000);

    // No PII is stored in the database. Returns immediate confirmation to applicant.
    return NextResponse.json({
      success: true,
      message: "Application received successfully! Please retain your reference number.",
      refId,
    });
  } catch (error: any) {
    console.error("Apply API error:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to process application" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Applicant data storage on website database is disabled for privacy.",
    data: [],
  });
}
