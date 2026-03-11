export type ScenarioCategory =
  | "Best Case"
  | "Worst Case"
  | "Most Likely"
  | "Wildcard";

export interface ImpactScores {
  emotional: number;     // -10 to +10
  financial: number;     // -10 to +10
  social: number;        // -10 to +10
  future_growth: number; // -10 to +10
  health: number;        // -10 to +10
  career: number;        // -10 to +10
}

export interface TimelineEvent {
  year: string; // e.g., "Year 1", "Year 3", "Year 5"
  description: string;
}

export interface Scenario {
  id: string;
  title: string;
  probability: number;         // 1–100
  description: string;
  category: ScenarioCategory;
  impact_scores: ImpactScores;
  timeline_events: TimelineEvent[];
}

export interface SimulationRequest {
  decision: string;
  context: string;
  risk_tolerance: number;      // 1 (Safe) to 10 (Adventurous)
  timeframe: "1 year" | "5 years" | "10 years";
}

export interface SimulationResponse {
  scenarios: Scenario[];
  decision_summary: string;
}

export type SortKey = "probability" | "financial" | "emotional" | "social" | "future_growth" | "health" | "career";
