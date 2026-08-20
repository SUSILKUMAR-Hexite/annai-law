import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const SECRET_KEY = "ANNAI_ADMIN_2026";
const SECRET_PIN = "9000";

const ALLOWED_SECTIONS = [
  "site",
  "about",
  "academics",
  "admissions",
  "campus",
  "student_life",
  "programmes",
  "blogs",
  "news",
  "events",
  "gallery",
  "faqs",
];

const DATA_DIR = path.join(process.cwd(), "src", "data");

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get("section");

    if (section === "all") {
      const allData: Record<string, any> = {};
      for (const sec of ALLOWED_SECTIONS) {
        const filePath = path.join(DATA_DIR, `${sec}.json`);
        try {
          const content = await fs.readFile(filePath, "utf-8");
          allData[sec] = JSON.parse(content);
        } catch {
          allData[sec] = null;
        }
      }
      return NextResponse.json({ success: true, data: allData });
    }

    if (!section || !ALLOWED_SECTIONS.includes(section)) {
      return NextResponse.json(
        { success: false, message: "Invalid section specified" },
        { status: 400 }
      );
    }

    const filePath = path.join(DATA_DIR, `${section}.json`);
    const content = await fs.readFile(filePath, "utf-8");
    const data = JSON.parse(content);

    return NextResponse.json({ success: true, section, data });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to read content" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { key, pin, section, data } = body;

    if (key !== SECRET_KEY || pin !== SECRET_PIN) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: Invalid Secret Key or PIN" },
        { status: 401 }
      );
    }

    if (!section || !ALLOWED_SECTIONS.includes(section)) {
      return NextResponse.json(
        { success: false, message: "Invalid section specified" },
        { status: 400 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { success: false, message: "No content data provided" },
        { status: 400 }
      );
    }

    const filePath = path.join(DATA_DIR, `${section}.json`);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");

    return NextResponse.json({
      success: true,
      message: `Section '${section}' updated successfully!`,
      section,
      data,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to save section content" },
      { status: 500 }
    );
  }
}
