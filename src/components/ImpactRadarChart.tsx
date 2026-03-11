"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Scenario } from "@/types/simulation";

interface Props {
  scenarios: Scenario[];
}

export default function ImpactRadarChart({ scenarios }: Props) {
  // Average the top 3 most-likely scenarios by probability
  const sorted = [...scenarios].sort((a, b) => b.probability - a.probability);
  const top3 = sorted.slice(0, 3);

  const avg = (key: keyof Scenario["impact_scores"]) =>
    Math.round((top3.reduce((sum, s) => sum + s.impact_scores[key], 0) / top3.length) * 10) / 10;

  const data = [
    { axis: "Emotional",    value: avg("emotional"),     fullMark: 10 },
    { axis: "Financial",    value: avg("financial"),     fullMark: 10 },
    { axis: "Social",       value: avg("social"),        fullMark: 10 },
    { axis: "Future Growth",value: avg("future_growth"), fullMark: 10 },
    { axis: "Health",       value: avg("health"),        fullMark: 10 },
    { axis: "Career",       value: avg("career"),        fullMark: 10 },
  ];

  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
        <PolarGrid stroke="rgba(255,255,255,0.1)" />
        <PolarAngleAxis
          dataKey="axis"
          tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "Inter, sans-serif" }}
        />
        <Radar
          name="Top 3 Average"
          dataKey="value"
          stroke="#8b5cf6"
          fill="#8b5cf6"
          fillOpacity={0.25}
          strokeWidth={2}
          dot={{ fill: "#a78bfa", r: 4 }}
        />
        <Tooltip
          contentStyle={{
            background: "rgba(10,10,31,0.95)",
            border: "1px solid rgba(139,92,246,0.4)",
            borderRadius: "10px",
            fontSize: "12px",
            color: "#e2e8f0",
          }}
          formatter={(value) => {
            const v = typeof value === "number" ? value : 0;
            return [`${v > 0 ? "+" : ""}${v}`, "Avg Score"];
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
