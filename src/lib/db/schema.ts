export interface User {
  id: string;
  email: string;
  passwordHash: string; // bcrypt/argon2 simulation
  isVerified: boolean;
  activeRole: "Founder" | "Mentor" | "Investor" | "Admin";
  createdAt: string;
}

export interface Profile {
  userId: string;
  name: string;
  avatarUrl?: string;
  country: string;
  state?: string;
  city: string;
  phone: string;
  linkedin: string;
  website?: string;
  bio: string;
}

export interface StartupProfile {
  userId: string;
  name: string;
  tagline: string;
  industry: string;
  stage: string;
  problemStatement: string;
  solution: string;
  targetAudience: string;
  businessModel: string;
  revenueModel: string;
  countryOfOperation: string;
  website?: string;
  teamSize: string;
  logoUrl?: string;
  pitchDeckUrl?: string;
}

export interface UserPreferences {
  userId: string;
  primaryGoals: string[];
  interests: string[];
  preferredIndustries: string[];
  notificationsEnabled: boolean;
  language: string;
}

export interface Session {
  id: string;
  userId: string;
  expiresAt: string;
}

export interface OAuthAccount {
  userId: string;
  provider: "google" | "github" | "linkedin";
  providerUserId: string;
  accessToken: string;
}

export interface OnboardingProgress {
  userId: string;
  currentStep: number;
  isCompleted: boolean;
  updatedAt: string;
}
