import { NextResponse } from "next/server";

const SECRET_KEY = "ANNAI_ADMIN_2026";
const SECRET_PIN = "9000";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { key, pin } = body;

    if (key === SECRET_KEY && pin === SECRET_PIN) {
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
