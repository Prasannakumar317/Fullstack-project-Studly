import { NextResponse } from "next/server";
import { dbOperations } from "@/lib/db/mockDb";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "A valid email address is required." },
        { status: 400 }
      );
    }

    const user = dbOperations.findUserByEmail(email);
    
    // We respond with success even if the user wasn't found (standard security practice to prevent account enumeration)
    if (user) {
      console.log(`[MAIL SYSTEM] Password reset link sent to: ${email}`);
    } else {
      console.log(`[MAIL SYSTEM] Password reset requested for non-existent: ${email}`);
    }

    return NextResponse.json({
      success: true,
      message: "If an account exists, a reset link has been dispatched.",
    });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred during password recovery." },
      { status: 500 }
    );
  }
}
