import { NextRequest, NextResponse } from "next/server";
import { waitlistSchema } from "@/lib/validation";
import { addWaitlistEntry } from "@/lib/waitlist";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = waitlistSchema.safeParse(body);

    if (!result.success) {
      const errorMessage =
        result.error.errors[0]?.message || "Invalid email address";
      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: 400 }
      );
    }

    const { email } = result.data;
    const userAgent = req.headers.get("user-agent") || undefined;
    const ip = req.headers.get("x-forwarded-for") || undefined;

    const { isDuplicate } = await addWaitlistEntry({
      email,
      createdAt: new Date().toISOString(),
      userAgent,
      ip,
    });

    if (isDuplicate) {
      return NextResponse.json(
        {
          success: true,
          isDuplicate: true,
          message: "You're already on the waitlist! We'll let you know when SparLink opens in your area.",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        isDuplicate: false,
        message: "We'll let you know when SparLink opens in your area.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("API /waitlist error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
