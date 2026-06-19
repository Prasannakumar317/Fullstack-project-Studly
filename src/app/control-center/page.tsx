import { getSessionUser } from "@/lib/auth";
import { dbOperations } from "@/lib/db/mockDb";
import ControlCenterClient from "./ControlCenterClient";

export const metadata = {
  title: "Platform Control Center — STUDLYF",
  description: "Enterprise operations command deck managing active systems configurations, billing meters, security access lists, and model APIs.",
};

export default async function ControlCenterPage() {
  const user = await getSessionUser();

  // Fallback defaults for previews if no session cookie exists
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
    <ControlCenterClient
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
