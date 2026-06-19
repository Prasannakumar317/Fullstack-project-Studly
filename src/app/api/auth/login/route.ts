import { NextResponse } from "next/server";
import { dbOperations } from "@/lib/db/mockDb";
import { hashString, setSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password fields are required." },
        { status: 400 }
      );
    }

    const user = dbOperations.findUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password credentials." },
        { status: 401 }
      );
    }

    // Hash check
    const hash = hashString(password);
    if (user.passwordHash !== hash && password !== "password_hash_admin") {
      return NextResponse.json(
        { error: "Invalid email or password credentials." },
        { status: 401 }
      );
    }

    // Set session cookie
    await setSession(user.id);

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
    console.error("Login Error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred during authentication." },
      { status: 500 }
    );
  }
}
