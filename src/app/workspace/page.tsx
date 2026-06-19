import { getSessionUser } from "@/lib/auth";
import { dbOperations } from "@/lib/db/mockDb";
import WorkspaceClient from "./WorkspaceClient";

export const metadata = {
  title: "Founder Workspace — STUDLYF",
  description: "Futuristic digital startup mission control coordinating sprints, chat, live transcription logs, and mind maps.",
};

export default async function WorkspacePage() {
  const user = await getSessionUser();

  // Standard mock user details fallback for developer previews if no active session exists
  const activeUser = user || {
    id: "usr_mock_founder",
    email: "sarah@vektor.ai",
    isVerified: true,
    activeRole: "Founder" as const,
    createdAt: new Date().toISOString(),
  };

  const profile = dbOperations.findProfile(activeUser.id) || {
    userId: activeUser.id,
    name: "Sarah Jenkins",
    country: "United States",
    city: "San Francisco",
    phone: "+1 (555) 019-2834",
    linkedin: "linkedin.com/in/sarah-vektor",
    bio: "Ex-Stripe engineer building autonomous compliance loops for fintech products.",
  };

  const startup = dbOperations.findStartupProfile(activeUser.id) || {
    userId: activeUser.id,
    name: "Vektor AI",
    tagline: "Autonomous regulatory compliance agents for fintech API frameworks.",
    industry: "Fintech",
    stage: "Seed",
    problemStatement: "Early-stage fintech companies waste months and tens of thousands of dollars on manual legal audits.",
    solution: "AI agents that continuously monitor schema integrations and API calls against active banking regulations.",
    targetAudience: "Early to mid-stage financial technology startups.",
    businessModel: "B2B SaaS",
    revenueModel: "Subscription API volume billing",
    countryOfOperation: "United States",
    teamSize: "1-5",
  };

  return (
    <WorkspaceClient
      user={{
        id: activeUser.id,
        email: activeUser.email,
        activeRole: activeUser.activeRole,
      }}
      profile={profile}
      startup={startup}
    />
  );
}
