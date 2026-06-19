import { NextResponse } from "next/server";
import { dbOperations } from "@/lib/db/mockDb";
import { getSessionUser } from "@/lib/auth";

export async function POST() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized access: login required." },
        { status: 401 }
      );
    }

    dbOperations.verifyUserEmail(user.id);

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        activeRole: user.activeRole,
        isVerified: true,
      },
    });
  } catch (error) {
    console.error("Verify Email Error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred during verification." },
      { status: 500 }
    );
  }
}
