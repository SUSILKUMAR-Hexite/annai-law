import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, course, qualification, percentage, city, refId: customRef } = body || {};

    if (!fullName || !phone || !email || !course) {
      return NextResponse.json(
        { success: false, message: "Missing required fields (fullName, phone, email, course)" },
        { status: 400 }
      );
    }

    const refId = customRef || "ACL-2026-" + Math.floor(10000 + Math.random() * 90000);

    let application = null;
    try {
      application = await (prisma as any).admissionApplication.create({
        data: {
          refId,
          fullName,
          phone,
          email,
          course,
          qualification: qualification || "N/A",
          percentage: percentage || "N/A",
          city: city || "N/A",
          status: "PENDING",
        },
      });
    } catch (dbErr: any) {
      console.error("Failed to save application to DB:", dbErr);
    }

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully",
      refId,
      application,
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
  try {
    const applications = await (prisma as any).admissionApplication.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, count: applications.length, data: applications });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to fetch applications" },
      { status: 500 }
    );
  }
}
