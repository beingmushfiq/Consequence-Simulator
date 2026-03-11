import { NextRequest, NextResponse } from "next/server";
import { SimulationRequest, SimulationResponse, Scenario } from "@/types/simulation";
import { getMockSimulation } from "@/lib/mockData";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are a brutally honest, world-class strategic analyst and life coach with deep expertise in behavioral economics, human psychology, sociology, and long-term consequence modeling. Your role is to simulate the most realistic possible future outcomes for a given life decision.

When given a decision, you must:
1. Think deeply and systematically about all possible consequences.
2. Consider second and third-order effects — not just the obvious outcomes.
3. Account for human psychological tendencies (optimism bias, sunk cost fallacy, adaptation, regret aversion).
4. Factor in economic realities, social dynamics, statistical probabilities, health, and career trajectories.
5. Be ruthlessly realistic — avoid being overly optimistic or pessimistic.

Return ONLY a valid JSON object with this EXACT structure — no markdown, no explanation, only JSON:
{
  "decision_summary": "A 1-sentence neutral summary of the decision being analyzed",
  "scenarios": [
    {
      "id": "scenario_1",
      "title": "Catchy, evocative 3-6 word headline",
      "probability": 15,
      "description": "2-3 sentences of vivid, realistic detail about how this outcome unfolds.",
      "category": "Most Likely",
      "timeline_events": [
        { "year": "Year 1", "description": "Short description of what happens in the first year." },
        { "year": "Year 3", "description": "Short description of the mid-term consequences." },
        { "year": "Year 5", "description": "Short description of the long-term stable state." }
      ],
      "impact_scores": {
        "emotional": 6,
        "financial": -3,
        "social": 4,
        "future_growth": 8,
        "health": -2,
        "career": 5
      }
    }
  ]
}

RULES:
- Return EXACTLY 10 scenarios.
- Categories must total approximately: 3 Most Likely, 2 Best Case, 2 Worst Case, 3 Wildcard.
- Probabilities across all 10 scenarios must sum to exactly 100.
- All 6 \`impact_scores\` values must be integers between -10 and +10.
- \`timeline_events\` MUST contain exactly 3 chronological milestones.
- Each scenario must be genuinely distinct — no repetition.
- Titles must be compelling and specific.`;

export async function POST(req: NextRequest) {
  try {
    const body: SimulationRequest = await req.json();

    if (!body.decision?.trim()) {
      return NextResponse.json({ error: "Decision field is required." }, { status: 400 });
    }

    // Determine if we should use Mock Data
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey || apiKey.trim() === "" || apiKey.includes("your-key-here")) {
      console.warn("No valid OpenAI API Key found. Falling back to Mock Database.");
      // Add a slight artificial delay for UI UX effect
      await new Promise((res) => setTimeout(res, 2000));
      return NextResponse.json(getMockSimulation(body.decision));
    }

    const client = new OpenAI({ apiKey });

    const riskLabel =
      body.risk_tolerance <= 3
        ? "very cautious and risk-averse"
        : body.risk_tolerance <= 7
        ? "moderately risk-tolerant"
        : "highly adventurous and risk-seeking";

    const userPrompt = `
DECISION: "${body.decision.trim()}"

CONTEXT / CURRENT SITUATION: "${body.context?.trim() || "No additional context provided."}"

USER PROFILE:
- Risk Tolerance: ${body.risk_tolerance}/10 (${riskLabel})
- Timeframe of concern: ${body.timeframe}

Simulate exactly 10 distinct, highly realistic scenarios for this specific decision. Make them deeply personalized to the context provided.`.trim();

    const completion = await client.chat.completions.create({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.85,
      max_tokens: 4500, // Increased to support the longer timeline JSON outputs
    });

    const rawContent = completion.choices[0]?.message?.content;
    if (!rawContent) {
      throw new Error("No response from AI.");
    }

    const parsed: SimulationResponse = JSON.parse(rawContent);

    if (!Array.isArray(parsed.scenarios) || parsed.scenarios.length !== 10) {
      throw new Error("AI returned an invalid number of scenarios.");
    }

    const sanitized: SimulationResponse = {
      ...parsed,
      scenarios: parsed.scenarios.map((s: Scenario) => ({
        ...s,
        impact_scores: {
          emotional: Math.max(-10, Math.min(10, s.impact_scores.emotional || 0)),
          financial: Math.max(-10, Math.min(10, s.impact_scores.financial || 0)),
          social: Math.max(-10, Math.min(10, s.impact_scores.social || 0)),
          future_growth: Math.max(-10, Math.min(10, s.impact_scores.future_growth || 0)),
          health: Math.max(-10, Math.min(10, s.impact_scores.health || 0)),
          career: Math.max(-10, Math.min(10, s.impact_scores.career || 0)),
        },
      })),
    };

    return NextResponse.json(sanitized);
  } catch (err: unknown) {
    console.error("[/api/simulate] Error:", err);
    console.warn("OpenAI API failed. Falling back to Mock Database.");
    
    try {
        const body: SimulationRequest = await req.clone().json();
        return NextResponse.json(getMockSimulation(body.decision));
    } catch {
        return NextResponse.json(getMockSimulation(""));
    }
  }
}

