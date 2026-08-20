import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const SECRET_KEY = "ANNAI_ADMIN_2026";
const SECRET_PIN = "9000";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const key = formData.get("key") as string;
    const pin = formData.get("pin") as string;
    const file = formData.get("file") as File;

    if (key !== SECRET_KEY || pin !== SECRET_PIN) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: Invalid Secret Key or PIN" },
        { status: 401 }
      );
    }

    if (!file) {
      return NextResponse.json(
        { success: false, message: "No file provided" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ext = path.extname(file.name) || ".png";
    const filename = `cms_${Date.now()}_${Math.random().toString(36).substring(2, 7)}${ext}`;

    try {
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      await fs.mkdir(uploadsDir, { recursive: true });
      const filePath = path.join(uploadsDir, filename);
      await fs.writeFile(filePath, buffer);

      return NextResponse.json({
        success: true,
        url: `/uploads/${filename}`,
        message: "File uploaded successfully!",
      });
    } catch (fsErr) {
      // Writable local filesystem unavailable (Vercel read-only environment)
      // Fallback: convert file to Base64 Data URL
      const mimeType = file.type || "image/png";
      const base64 = buffer.toString("base64");
      const dataUrl = `data:${mimeType};base64,${base64}`;

      return NextResponse.json({
        success: true,
        url: dataUrl,
        message: "File converted to Data URL for Vercel compatibility!",
      });
    }
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Failed to upload file" },
      { status: 500 }
    );
  }
}

