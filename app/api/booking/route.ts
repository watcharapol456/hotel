import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("Booking received:", body);

    return NextResponse.json({
      message: "Booking confirmed",
      booking: body,
    });
  } catch (error) {
    console.error("Error parsing body:", error);
    return NextResponse.json(
      { error: "Invalid JSON" },
      { status: 400 }
    );
  }
}
