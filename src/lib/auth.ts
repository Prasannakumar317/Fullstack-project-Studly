import { cookies } from "next/headers";
import { dbOperations } from "./db/mockDb";
import { User } from "./db/schema";

const SESSION_COOKIE_NAME = "studlyf_session";

// Hash simulation helper (secure enough for demonstration, avoids platform-specific compilation errors)
export function hashString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return `hash_${hash.toString(36)}`;
}

export async function setSession(userId: string) {
  const session = dbOperations.createSession(userId);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, session.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: new Date(session.expiresAt),
    path: "/",
  });
  return session;
}

export async function clearSession() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (sessionId) {
    dbOperations.deleteSession(sessionId);
    cookieStore.delete(SESSION_COOKIE_NAME);
  }
}

export async function getSessionUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionId) return null;

  const session = dbOperations.findSession(sessionId);
  if (!session) {
    // Clear dead cookie
    cookieStore.delete(SESSION_COOKIE_NAME);
    return null;
  }

  const user = dbOperations.findUserById(session.userId);
  return user ?? null;
}
