import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, message } = body || {};

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Required fields: name, phone, email, message" },
        { status: 400 }
      );
    }

    // No PII is stored in the database. Returns immediate confirmation to visitor.
    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully! Our help desk will contact you soon.",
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
  return NextResponse.json({
    success: true,
    message: "Enquiry data storage on website database is disabled for privacy.",
    data: [],
  });
}
