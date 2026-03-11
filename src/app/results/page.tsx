"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, TrendingUp, Heart, Users, Sprout, Zap, Filter, BarChart2, Activity, Briefcase } from "lucide-react";
import { SimulationResponse, SortKey, Scenario } from "@/types/simulation";
import ScenarioCard from "@/components/ScenarioCard";
import ImpactRadarChart from "@/components/ImpactRadarChart";

const SORT_OPTIONS: { key: SortKey; label: string; Icon: React.ElementType }[] = [
  { key: "probability",    label: "Probability",    Icon: Zap },
  { key: "financial",      label: "Financial",      Icon: TrendingUp },
  { key: "emotional",      label: "Emotional",      Icon: Heart },
  { key: "health",         label: "Health",         Icon: Activity },
  { key: "career",         label: "Career",         Icon: Briefcase },
  { key: "social",         label: "Social",         Icon: Users },
  { key: "future_growth",  label: "Future Growth",  Icon: Sprout },
];

function getSortValue(s: Scenario, key: SortKey): number {
  if (key === "probability") return s.probability;
  return s.impact_scores[key];
}

// Aggregate stats for a set of scenarios
function getAggregateStats(scenarios: Scenario[]) {
  if (!scenarios.length) return { emotional: 0, financial: 0, social: 0, future_growth: 0, health: 0, career: 0 };
  const sum = scenarios.reduce(
    (acc, s) => ({
      emotional:    acc.emotional    + s.impact_scores.emotional,
      financial:    acc.financial    + s.impact_scores.financial,
      social:       acc.social       + s.impact_scores.social,
      future_growth:acc.future_growth+ s.impact_scores.future_growth,
      health:       acc.health       + s.impact_scores.health,
      career:       acc.career       + s.impact_scores.career,
    }),
    { emotional: 0, financial: 0, social: 0, future_growth: 0, health: 0, career: 0 }
  );
  const n = scenarios.length;
  return {
    emotional:    +(sum.emotional    / n).toFixed(1),
    financial:    +(sum.financial    / n).toFixed(1),
    health:       +(sum.health       / n).toFixed(1),
    career:       +(sum.career       / n).toFixed(1),
    social:       +(sum.social       / n).toFixed(1),
    future_growth:+(sum.future_growth/ n).toFixed(1),
  };
}

const STAT_META = [
  { key: "emotional" as const,     label: "Emotional",     Icon: Heart,      pos: "#10b981", neg: "#ef4444" },
  { key: "financial" as const,     label: "Financial",     Icon: TrendingUp, pos: "#06b6d4", neg: "#f97316" },
  { key: "health" as const,        label: "Health",        Icon: Activity,   pos: "#22c55e", neg: "#dc2626" },
  { key: "career" as const,        label: "Career",        Icon: Briefcase,  pos: "#3b82f6", neg: "#ea580c" },
  { key: "social" as const,        label: "Social",        Icon: Users,      pos: "#a78bfa", neg: "#f43f5e" },
  { key: "future_growth" as const, label: "Future Growth", Icon: Sprout,     pos: "#f59e0b", neg: "#6b7280" },
];

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<SimulationResponse | null>(null);
  const [decision, setDecision] = useState<string>("");
  const [sortKey, setSortKey] = useState<SortKey>("probability");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    // Run once on mount — read from sessionStorage (safe pattern)
    const raw = sessionStorage.getItem("simulationResult");
    const dec = sessionStorage.getItem("simulationDecision");
    if (!raw) {
      router.replace("/");
      return;
    }
    const parsed: SimulationResponse = JSON.parse(raw);
    setResult(parsed);
    setDecision(dec ?? "");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sorted = useMemo(() => {
    if (!result) return [];
    return [...result.scenarios].sort(
      (a, b) => getSortValue(b, sortKey) - getSortValue(a, sortKey)
    );
  }, [result, sortKey]);

  const stats = useMemo(() => result ? getAggregateStats(result.scenarios) : null, [result]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-10 max-w-7xl mx-auto">
      {/* Back button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => router.push("/")}
        className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-8 transition-colors group"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        New Simulation
      </motion.button>

      {/* Decision Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <div className="flex items-center gap-2 mb-3">
          <Zap size={14} className="text-purple-400" />
          <span className="text-xs font-semibold uppercase tracking-widest text-purple-400">
            Multiverse Dashboard
          </span>
        </div>
        <h1 className="font-outfit text-3xl sm:text-4xl font-bold text-white leading-tight mb-3">
          10 Futures Simulated
        </h1>
        <div className="glass rounded-xl px-5 py-3 inline-block max-w-2xl">
          <p className="text-slate-300 text-sm leading-relaxed">
            <span className="text-slate-500 text-xs font-semibold uppercase mr-2">Decision:</span>
            {decision}
          </p>
          {result.decision_summary && (
            <p className="text-slate-400 text-xs mt-1 italic">{result.decision_summary}</p>
          )}
        </div>
      </motion.div>

      {/* Aggregate Overview Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="grid lg:grid-cols-5 gap-6 mb-10"
      >
        {/* Radar Chart */}
        <div className="lg:col-span-2 glass-strong rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-1">
            <BarChart2 size={14} className="text-purple-400" />
            <span className="text-xs font-semibold uppercase tracking-widest text-purple-400">
              Impact Overview
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-4">Top 3 most probable scenarios averaged</p>
          <ImpactRadarChart scenarios={result.scenarios} />
        </div>

        {/* Aggregate Stat Cards */}
        <div className="lg:col-span-3 grid grid-cols-2 gap-4">
          {stats && STAT_META.map(({ key, label, Icon, pos, neg }, i) => {
            const val = stats[key];
            const color = val >= 0 ? pos : neg;
            const pct = (Math.abs(val) / 10) * 100;
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="glass-strong rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: `${color}22`, border: `1px solid ${color}44` }}
                  >
                    <Icon size={13} style={{ color }} />
                  </div>
                  <span className="text-xs font-semibold text-slate-400">{label}</span>
                </div>
                <div
                  className="font-outfit text-3xl font-bold mb-3"
                  style={{ color }}
                >
                  {val > 0 ? "+" : ""}{val}
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.5 + i * 0.07 }}
                    className="h-full rounded-full"
                    style={{ background: color }}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {val >= 0 ? "Positive" : "Negative"} average impact
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Sort Controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-center gap-3 mb-6 flex-wrap"
      >
        <div className="flex items-center gap-1.5 text-slate-500 text-xs">
          <Filter size={12} />
          <span className="uppercase tracking-widest font-semibold">Sort by</span>
        </div>
        {SORT_OPTIONS.map(({ key, label, Icon }) => (
          <button
            key={key}
            onClick={() => setSortKey(key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border ${
              sortKey === key
                ? "bg-purple-600/30 border-purple-500/60 text-purple-300"
                : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/8 hover:text-white"
            }`}
          >
            <Icon size={11} />
            {label}
          </button>
        ))}
      </motion.div>

      {/* Category Legend */}
      <div className="flex gap-3 mb-6 flex-wrap">
        {(["Most Likely", "Best Case", "Worst Case", "Wildcard"] as const).map((cat) => (
          <div key={cat} className="flex items-center gap-1.5">
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                cat === "Best Case"   ? "badge-best"
                : cat === "Worst Case" ? "badge-worst"
                : cat === "Most Likely" ? "badge-likely"
                : "badge-wild"
              }`}
            >
              {cat}
            </span>
            <span className="text-xs text-slate-600">
              — {result.scenarios.filter((s) => s.category === cat).length} scenarios
            </span>
          </div>
        ))}
      </div>

      {/* Scenario Grid */}
      <motion.div
        layout
        className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {sorted.map((scenario, idx) => (
            <ScenarioCard
              key={scenario.id}
              scenario={scenario}
              index={idx}
              isExpanded={expandedId === scenario.id}
              onToggle={() =>
                setExpandedId((prev) => (prev === scenario.id ? null : scenario.id))
              }
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Footer */}
      <div className="mt-16 text-center text-xs text-slate-700 pb-8">
        <p>AI-generated predictions for informational purposes only. Always consult professionals for major life decisions.</p>
        <p className="mt-1 text-slate-800">Powered by GPT-4o · Consequence Simulator</p>
      </div>
    </div>
  );
}
