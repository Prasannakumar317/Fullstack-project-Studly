import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const user = await getSessionUser();
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Message content is required." }, { status: 400 });
    }

    const query = message.toLowerCase().trim();
    let responseText = "";

    if (query.includes("summarize") || query.includes("metrics") || query.includes("health")) {
      responseText = "Vektor AI currently holds a 94.2% Viability Index with 1 completed and 1 active milestone. Your next primary operational checkpoint is finishing the FDIC guidelines mapping hooks. You have 3 matched funding opportunities totaling $425,000 in equity and grants.";
    } else if (query.includes("funding") || query.includes("grant") || query.includes("raise")) {
      responseText = "Your strongest funding match is the NSF SBIR Phase I Grant ($275,000 non-dilutive) with 91% alignment. We also identified match paths with Gradient Ventures ($500k SAFE) and Vercel Ventures ($150k + credits). Direct VC path matching is active.";
    } else if (query.includes("roadmap") || query.includes("task") || query.includes("todo")) {
      responseText = "Your current milestone is: 'Build & Deploy Core API'. You have completed 1 task (FDIC guidelines schema mapping) and have 2 pending tasks: sandbox authentication build and dashboard metric monitoring integrations.";
    } else {
      responseText = `I have logged your request: "${message}". Based on Vektor AI compliance parameters, we recommend mapping FDIC security controls before closing early-stage SAFEs to secure premium valuation tiers. Let me know if you would like me to draft a banking SAFE template.`;
    }

    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({
      success: true,
      response: responseText,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Copilot API Error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred in copilot communication." },
      { status: 500 }
    );
  }
}
