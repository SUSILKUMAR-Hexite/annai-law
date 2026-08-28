import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { DEFAULT_CMS_DATA } from "@/data/defaultCmsData";

export const dynamic = "force-dynamic";

const SECRET_KEY = "annai2026";
const SECRET_PIN = "9000";

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

async function readSectionData(section: string): Promise<any> {
  try {
    const dbRecord = await prisma.cmsContent.findUnique({
      where: { section },
    });
    if (dbRecord && dbRecord.data) {
      return JSON.parse(dbRecord.data);
    }
  } catch (dbErr) {
    console.error(`Prisma DB read error for section '${section}':`, dbErr);
  }
  return DEFAULT_CMS_DATA[section] || null;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get("section");

    if (section === "all") {
      let records: any[] = [];
      try {
        records = await prisma.cmsContent.findMany();
      } catch (e) {
        console.error("Prisma findMany error:", e);
      }

      const allData: Record<string, any> = { ...DEFAULT_CMS_DATA };
      for (const rec of records) {
        try {
          allData[rec.section] = JSON.parse(rec.data);
        } catch {
          allData[rec.section] = rec.data;
        }
      }
      return NextResponse.json({ success: true, data: allData }, { headers: NO_CACHE_HEADERS });
    }

    if (!section) {
      return NextResponse.json(
        { success: false, message: "No section specified" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const data = await readSectionData(section);
    return NextResponse.json({ success: true, section, data }, { headers: NO_CACHE_HEADERS });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to read content" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function POST(request: Request) {
  try {
    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON body provided" },
        { status: 400 }
      );
    }

    const { key, pin, section, data } = body || {};

    if (key !== SECRET_KEY || pin !== SECRET_PIN) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: Invalid Secret Key or PIN" },
        { status: 401 }
      );
    }

    if (!section || !data) {
      return NextResponse.json(
        { success: false, message: "Missing section or content data" },
        { status: 400 }
      );
    }

    const jsonStringData = JSON.stringify(data);

    // Save directly to Database
    const updatedRecord = await prisma.cmsContent.upsert({
      where: { section },
      update: { data: jsonStringData },
      create: { section, data: jsonStringData },
    });

    return NextResponse.json(
      {
        success: true,
        message: `Section content updated live successfully!`,
        section: updatedRecord.section,
        data,
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error: any) {
    console.error("Save section error:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to save section content" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
