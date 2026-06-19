import { User, Profile, StartupProfile, UserPreferences, Session, OnboardingProgress } from "./schema";

// Helper to persist database state across Hot Module Reloads (HMR) in Next.js development
interface GlobalMockDb {
  users: User[];
  profiles: Profile[];
  startupProfiles: StartupProfile[];
  preferences: UserPreferences[];
  sessions: Session[];
  onboardingProgress: OnboardingProgress[];
}

const globalForMockDb = globalThis as unknown as {
  mockDb: GlobalMockDb | undefined;
};

export const mockDb = globalForMockDb.mockDb ?? {
  users: [
    // Pre-populate an administrator account for previewing and onboarding testing
    {
      id: "usr_admin",
      email: "admin@studlyf.io",
      passwordHash: "password_hash_admin", // mock check
      isVerified: true,
      activeRole: "Admin",
      createdAt: new Date().toISOString(),
    },
  ],
  profiles: [],
  startupProfiles: [],
  preferences: [],
  sessions: [],
  onboardingProgress: [],
};

if (process.env.NODE_ENV !== "production") {
  globalForMockDb.mockDb = mockDb;
}

// Database Helper Utilities
export const dbOperations = {
  // User CRUD
  createUser: (email: string, passwordHash: string): User => {
    const newUser: User = {
      id: `usr_${Math.random().toString(36).substring(2, 9)}`,
      email,
      passwordHash,
      isVerified: false,
      activeRole: "Founder", // default
      createdAt: new Date().toISOString(),
    };
    mockDb.users.push(newUser);
    return newUser;
  },

  findUserByEmail: (email: string): User | undefined => {
    return mockDb.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },

  findUserById: (id: string): User | undefined => {
    return mockDb.users.find((u) => u.id === id);
  },

  updateUserRole: (userId: string, role: User["activeRole"]): boolean => {
    const user = mockDb.users.find((u) => u.id === userId);
    if (!user) return false;
    user.activeRole = role;
    return true;
  },

  verifyUserEmail: (userId: string): boolean => {
    const user = mockDb.users.find((u) => u.id === userId);
    if (!user) return false;
    user.isVerified = true;
    return true;
  },

  // Sessions CRUD
  createSession: (userId: string): Session => {
    const newSession: Session = {
      id: `sess_${Math.random().toString(36).substring(2, 15)}`,
      userId,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(), // 7 days
    };
    mockDb.sessions.push(newSession);
    return newSession;
  },

  findSession: (sessionId: string): Session | undefined => {
    const session = mockDb.sessions.find((s) => s.id === sessionId);
    if (!session) return undefined;
    // Check expiration
    if (new Date(session.expiresAt) < new Date()) {
      mockDb.sessions = mockDb.sessions.filter((s) => s.id !== sessionId);
      return undefined;
    }
    return session;
  },

  deleteSession: (sessionId: string): void => {
    mockDb.sessions = mockDb.sessions.filter((s) => s.id !== sessionId);
  },

  // Profiles CRUD
  saveProfile: (profile: Profile): void => {
    mockDb.profiles = mockDb.profiles.filter((p) => p.userId !== profile.userId);
    mockDb.profiles.push(profile);
  },

  findProfile: (userId: string): Profile | undefined => {
    return mockDb.profiles.find((p) => p.userId === userId);
  },

  // Startup Info CRUD
  saveStartupProfile: (startup: StartupProfile): void => {
    mockDb.startupProfiles = mockDb.startupProfiles.filter((s) => s.userId !== startup.userId);
    mockDb.startupProfiles.push(startup);
  },

  findStartupProfile: (userId: string): StartupProfile | undefined => {
    return mockDb.startupProfiles.find((s) => s.userId === userId);
  },

  // User Preferences CRUD
  savePreferences: (pref: UserPreferences): void => {
    mockDb.preferences = mockDb.preferences.filter((p) => p.userId !== pref.userId);
    mockDb.preferences.push(pref);
  },

  findPreferences: (userId: string): UserPreferences | undefined => {
    return mockDb.preferences.find((p) => p.userId === userId);
  },

  // Onboarding progress CRUD
  saveOnboardingProgress: (progress: OnboardingProgress): void => {
    mockDb.onboardingProgress = mockDb.onboardingProgress.filter((o) => o.userId !== progress.userId);
    mockDb.onboardingProgress.push(progress);
  },

  findOnboardingProgress: (userId: string): OnboardingProgress | undefined => {
    return mockDb.onboardingProgress.find((o) => o.userId === userId);
  },

  // Activity Log placeholder to prevent compile errors
  addActivityLog: (log: { userId: string; title: string; desc: string }): void => {
    console.log("Activity log added:", log);
  }
};
