import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { dbOperations } from "@/lib/db/mockDb";

export async function POST(req: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized access: login required to complete onboarding." },
        { status: 401 }
      );
    }

    const { role, profile, startup, preferences, currentStep, isCompleted } = await req.json();

    // 1. Save / Update User Role if selected
    if (role) {
      dbOperations.updateUserRole(user.id, role);
    }

    // 2. Save Profile details
    if (profile) {
      dbOperations.saveProfile({
        userId: user.id,
        name: profile.name || "",
        avatarUrl: profile.avatarUrl || "/avatars/default.png",
        country: profile.country || "",
        state: profile.state || "",
        city: profile.city || "",
        phone: profile.phone || "",
        linkedin: profile.linkedin || "",
        website: profile.website || "",
        bio: profile.bio || "",
      });
    }

    // 3. Save Startup Profile details (if founder)
    if (startup) {
      dbOperations.saveStartupProfile({
        userId: user.id,
        name: startup.name || "",
        tagline: startup.tagline || "",
        industry: startup.industry || "",
        stage: startup.stage || "",
        problemStatement: startup.problemStatement || "",
        solution: startup.solution || "",
        targetAudience: startup.targetAudience || "",
        businessModel: startup.businessModel || "",
        revenueModel: startup.revenueModel || "",
        countryOfOperation: startup.countryOfOperation || "",
        website: startup.website || "",
        teamSize: startup.teamSize || "",
        logoUrl: startup.logoUrl || "",
        pitchDeckUrl: startup.pitchDeckUrl || "",
      });
    }

    // 4. Save User Preferences
    if (preferences) {
      dbOperations.savePreferences({
        userId: user.id,
        primaryGoals: preferences.primaryGoals || [],
        interests: preferences.interests || [],
        preferredIndustries: preferences.preferredIndustries || [],
        notificationsEnabled: preferences.notificationsEnabled !== false,
        language: preferences.language || "en",
      });
    }

    // 5. Track Onboarding Progress
    dbOperations.saveOnboardingProgress({
      userId: user.id,
      currentStep: currentStep || 1,
      isCompleted: !!isCompleted,
      updatedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Onboarding progress saved successfully.",
      user: {
        id: user.id,
        email: user.email,
        activeRole: role || user.activeRole,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("Onboarding Save Error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred while saving onboarding details." },
      { status: 500 }
    );
  }
}
