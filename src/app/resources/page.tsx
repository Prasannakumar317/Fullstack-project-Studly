import { getSessionUser } from "@/lib/auth";
import { dbOperations } from "@/lib/db/mockDb";
import ResourcesClient from "./ResourcesClient";

export const metadata = {
  title: "AI Resource Hub — STUDLYF",
  description: "Futuristic digital knowledge command center with interactive playbooks, templates, and courses.",
};

export default async function ResourcesPage() {
  const user = await getSessionUser();

  // Standard mock user details fallback for developer previews if no active session cookie exists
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
    <ResourcesClient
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
