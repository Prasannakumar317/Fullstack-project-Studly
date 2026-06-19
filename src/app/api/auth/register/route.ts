import { NextResponse } from "next/server";
import { dbOperations } from "@/lib/db/mockDb";
import { hashString, setSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // Basic Input Validations
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "A valid email address is required." },
        { status: 400 }
      );
    }
    if (!password || password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters long." },
        { status: 400 }
      );
    }

    // Check Duplicate
    const existing = dbOperations.findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email address already exists." },
        { status: 409 }
      );
    }

    // Hash password & store
    const hash = hashString(password);
    const user = dbOperations.createUser(email, hash);

    // Auto-login (Session set)
    await setSession(user.id);

    // Mock verification email trigger
    console.log(`[MAIL SYSTEM] Verification code sent to: ${email}`);

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        activeRole: user.activeRole,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred during registration." },
      { status: 500 }
    );
  }
}
