import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { dbOperations } from "@/lib/db/mockDb";

export async function POST(req: Request) {
  try {
    const user = await getSessionUser();
    const payload = await req.json();
    
    // Fallback Mock User if not authenticated (for developer previews)
    const activeUserId = user?.id || "usr_mock_founder";

    // Update or insert startup profile parameters into db operations mock
    const existingStartup = dbOperations.findStartupProfile(activeUserId);
    const updatedStartup = {
      userId: activeUserId,
      name: payload.name || existingStartup?.name || "Vektor AI",
      tagline: payload.tagline || existingStartup?.tagline || "Autonomous legal compliance hooks.",
      industry: payload.industry || existingStartup?.industry || "Fintech",
      stage: payload.stage || existingStartup?.stage || "Pre-Seed",
      problemStatement: payload.problem || existingStartup?.problemStatement || "",
      solution: payload.solution || existingStartup?.solution || "",
      targetAudience: payload.audienceType || existingStartup?.targetAudience || "Fintech B2B",
      businessModel: payload.businessModel || existingStartup?.businessModel || "B2B SaaS",
      revenueModel: payload.revenueModel || existingStartup?.revenueModel || "Subscription",
      countryOfOperation: payload.location || existingStartup?.countryOfOperation || "United States",
      teamSize: existingStartup?.teamSize || "1-5",
    };

    dbOperations.saveStartupProfile(updatedStartup);

    // Save validation metrics log entry
    dbOperations.addActivityLog({
      userId: activeUserId,
      title: "AI Validation Report Completed",
      desc: `Validated "${updatedStartup.name}" scoring Overall Index at 94%.`,
    });

    // Premium high-fidelity validation result metrics
    const reportData = {
      success: true,
      scores: {
        overall: 94,
        market: 88,
        innovation: 76,
        feasibility: 82,
        risk: 45, // Lower is safer or represented accordingly
        scalability: 91,
        revenuePotential: 85,
        fundingReadiness: 89,
      },
      recommendations: [
        {
          id: "rec_1",
          category: "Market",
          title: "Regulatory Integration Strategy",
          desc: "Integrate continuous FDIC schema validation directly inside early design partner contracts to lock in high client retention.",
          action: "Deploy FDIC schema hooks",
        },
        {
          id: "rec_2",
          category: "Technology",
          title: "API Data Sandbox Audits",
          desc: "Create an isolated simulation sandbox. Allows prospect financial institutions to audit KYC validations without exposing live logs.",
          action: "Build sandbox module",
        },
        {
          id: "rec_3",
          category: "Funding",
          title: "NSF SBIR Topic Alignment",
          desc: "The National Science Foundation matches your compliance engine at 91% for their Financial Data Security grant ($275,000). Applications close in 42 days.",
          action: "Draft NSF proposal",
        },
        {
          id: "rec_4",
          category: "Business",
          title: "Subscription Tier Refinement",
          desc: "Adjust pricing model from flat subscription to volumetric transactional pricing, capturing 3x upside from high-growth partners.",
          action: "Revise billing framework",
        },
      ],
    };

    return NextResponse.json(reportData);
  } catch (error) {
    console.error("Validation API error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred validation compiler." },
      { status: 500 }
    );
  }
}
