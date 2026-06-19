import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { dbOperations } from "@/lib/db/mockDb";

export async function GET() {
  try {
    const user = await getSessionUser();
    
    // For local dev preview, if no active cookie exists, fallback to standard mock user details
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
      stage: "Pre-Seed",
      problemStatement: "Early-stage fintech companies waste months and tens of thousands of dollars on manual legal audits.",
      solution: "AI agents that continuously monitor schema integrations and API calls against active banking regulations.",
      targetAudience: "Early to mid-stage financial technology startups.",
      businessModel: "B2B SaaS",
      revenueModel: "Subscription API volume billing",
      countryOfOperation: "United States",
      teamSize: "1-5",
    };

    // Premium mockup data customized for dashboard visualization
    const healthScores = {
      ideaScore: 94,
      marketReadiness: 88,
      productReadiness: 76,
      businessReadiness: 82,
      fundingReadiness: 91,
      executionScore: 78,
      growthScore: 84,
    };

    const aiInsights = [
      {
        id: "insight_1",
        type: "competitor",
        title: "New Competitor Signal",
        desc: "A stealth-stage compliance platform registered a domain targeting 'fintech KYC auditing'. We recommend prioritizing your proprietary banking API integration data moat.",
        impact: "Medium",
        category: "Competitor Alert",
        isBookmarked: false,
      },
      {
        id: "insight_2",
        type: "grant",
        title: "NSF SBIR Phase I Grant Matching",
        desc: "Matching algorithm identifies a 91% alignment with NSF's 'Financial Data Security and Privacy' non-dilutive topic ($275,000). Applications close in 42 days.",
        impact: "High",
        category: "Funding Match",
        isBookmarked: true,
      },
      {
        id: "insight_3",
        type: "product",
        title: "Runway & Hiring Optimization",
        desc: "Based on your pre-seed target runway (18 months), AI suggests delaying dedicated in-house legal hires and utilizing vetted STUDLYF legal frameworks to conserve $12k/mo.",
        impact: "High",
        category: "Growth Recommendation",
        isBookmarked: false,
      },
    ];

    const milestones = [
      {
        id: "m1",
        title: "Validate Viability Indexes",
        status: "completed",
        tasks: [
          { name: "Scrape search trends & patents register", done: true },
          { name: "Compile target TAM/SAM estimations", done: true },
          { name: "Generate AI validation viability audit report", done: true },
        ],
      },
      {
        id: "m2",
        title: "Build & Deploy Core API",
        status: "active",
        tasks: [
          { name: "Complete schema mapping hooks for FDIC guidelines", done: true },
          { name: "Build secure sandbox authentication module", done: false },
          { name: "Integrate dashboard metric monitoring panels", done: false },
        ],
      },
      {
        id: "m3",
        title: "Acquire Early Design Partners",
        status: "pending",
        tasks: [
          { name: "Draft SAFEs for early financial advisors", done: false },
          { name: "Establish pilot integrations with 3 fintech partners", done: false },
        ],
      },
    ];

    const fundingMatches = [
      {
        id: "fund_1",
        name: "NSF SBIR Phase I Grant",
        provider: "National Science Foundation",
        amount: "$275,000",
        type: "Non-Dilutive Grant",
        matchRate: 91,
        deadline: "Aug 12, 2026",
      },
      {
        id: "fund_2",
        name: "Vercel Startup Accelerator",
        provider: "Vercel Ventures",
        amount: "$150,000 + Credits",
        type: "Accelerator Equity",
        matchRate: 88,
        deadline: "Jul 28, 2026",
      },
      {
        id: "fund_3",
        name: "Pre-Seed Allocation Syndicate",
        provider: "Gradient Ventures Match",
        amount: "$500,000 SAFE",
        type: "Venture Capital",
        matchRate: 84,
        deadline: "Rolling",
      },
    ];

    const radarOpportunities = [
      {
        id: "radar_1",
        title: "Y Combinator W27 Batch Applications",
        category: "Accelerator",
        date: "Deadline: Sep 1, 2026",
        perk: "$500k standard terms funding",
      },
      {
        id: "radar_2",
        title: "TechCrunch Disrupt Startup Battlefield",
        category: "Competition",
        date: "Oct 12-14, 2026",
        perk: "$100,000 equity-free prize",
      },
      {
        id: "radar_3",
        title: "AWS GenAI Accelerator Program",
        category: "Program",
        date: "Apply by Jul 30, 2026",
        perk: "$200,000 computing credits",
      },
    ];

    const activityTimeline = [
      {
        id: "act_1",
        title: "AI Validation Audit Generated",
        desc: "Market viability index calculated at 94.2% passing score.",
        time: "2 hours ago",
      },
      {
        id: "act_2",
        title: "SAFE Legal Template Created",
        desc: "Vektor AI pre-seed standard SAFE template downloaded.",
        time: "1 day ago",
      },
      {
        id: "act_3",
        title: "Investor Match Identified",
        desc: "Gradient Ventures matching profile saved by AI copilot.",
        time: "2 days ago",
      },
      {
        id: "act_4",
        title: "Ecosystem Workspace Provisioned",
        desc: "STUDLYF founder operating panel created.",
        time: "3 days ago",
      },
    ];

    return NextResponse.json({
      success: true,
      user: {
        id: activeUser.id,
        email: activeUser.email,
        activeRole: activeUser.activeRole,
      },
      profile,
      startup,
      healthScores,
      aiInsights,
      milestones,
      fundingMatches,
      radarOpportunities,
      activityTimeline,
    });
  } catch (error) {
    console.error("Dashboard Data Fetch Error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred fetching dashboard logs." },
      { status: 500 }
    );
  }
}
