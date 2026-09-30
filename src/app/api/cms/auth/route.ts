import { NextResponse } from "next/server";
import { verifyCmsCredentials } from "@/lib/cmsAuth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { key, pin } = body;

    if (verifyCmsCredentials(key, pin)) {
      return NextResponse.json({
        success: true,
        message: "Authenticated successfully",
      });
    }

    return NextResponse.json(
      { success: false, message: "Invalid Secret Key or PIN" },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to authenticate" },
      { status: 500 }
    );
  }
}
