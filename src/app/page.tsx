"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, AlertCircle } from "lucide-react";
import SimulationLoader from "@/components/SimulationLoader";
import { SimulationRequest, SimulationResponse } from "@/types/simulation";
import { useRouter } from "next/navigation";

const TIMEFRAMES = ["1 year", "5 years", "10 years"] as const;

const RISK_LABELS = [
  { min: 1, max: 2, label: "Very cautious", color: "#10b981" },
  { min: 3, max: 4, label: "Careful", color: "#34d399" },
  { min: 5, max: 6, label: "Balanced", color: "#f59e0b" },
  { min: 7, max: 8, label: "Bold", color: "#f97316" },
  { min: 9, max: 10, label: "Adventurous", color: "#ef4444" },
];

function getRiskLabel(val: number) {
  return RISK_LABELS.find((r) => val >= r.min && val <= r.max) ?? RISK_LABELS[2];
}

const ParticlesBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 35 }).map((_, i) => {
      // Deterministic pseudo-random values to avoid hydration mismatch and pure-render lints
      const sizeRandom = (i * 13.5) % 1;
      const leftRandom = (i * 27.2) % 1;
      const topRandom = (i * 7.1) % 1;
      const durationRandom = (i * 3.3) % 1;
      const delayRandom = (i * 5.7) % 1;

      return (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: sizeRandom * 3 + 1 + "px",
            height: sizeRandom * 3 + 1 + "px",
            background: i % 3 === 0 ? "#8b5cf6" : i % 3 === 1 ? "#06b6d4" : "#ec4899",
            left: leftRandom * 100 + "%",
            top: topRandom * 100 + "%",
            filter: "blur(1px)",
            boxShadow: `0 0 8px ${i % 3 === 0 ? "#8b5cf6" : i % 3 === 1 ? "#06b6d4" : "#ec4899"}`
          }}
          animate={{
            y: [0, -80 - topRandom * 80],
            x: [0, (leftRandom - 0.5) * 60],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 10 + durationRandom * 10,
            repeat: Infinity,
            delay: delayRandom * 10,
            ease: "linear"
          }}
        />
      );
    })}
  </div>
);

export default function HomePage() {
  const router = useRouter();
  const [decision, setDecision] = useState("");
  const [context, setContext] = useState("");
  const [riskTolerance, setRiskTolerance] = useState(5);
  const [timeframe, setTimeframe] = useState<"1 year" | "5 years" | "10 years">("5 years");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [charCount, setCharCount] = useState(0);

  const riskInfo = getRiskLabel(riskTolerance);

  const handleDecisionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDecision(e.target.value);
    setCharCount(e.target.value.length);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!decision.trim()) return;

    setError(null);
    setIsLoading(true);

    try {
      const body: SimulationRequest = {
        decision,
        context,
        risk_tolerance: riskTolerance,
        timeframe,
      };

      const res = await fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Simulation failed. Please try again.");
      }

      const data: SimulationResponse = await res.json();
      // Store results in sessionStorage for the results page
      sessionStorage.setItem("simulationResult", JSON.stringify(data));
      sessionStorage.setItem("simulationDecision", decision);
      router.push("/results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && <SimulationLoader key="loader" />}
      </AnimatePresence>

      <div className="min-h-screen relative flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
        <ParticlesBackground />
        
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-12 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold tracking-widest uppercase"
            style={{ background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.3)", color: "#a78bfa" }}>
            <Zap size={12} />
            AI-Powered Decision Engine
          </div>

          <h1 className="font-outfit text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-5">
            <span className="text-white">See Your </span>
            <span className="shimmer-text">Future</span>
            <br />
            <span className="text-white">Before You </span>
            <span style={{ color: "#06b6d4" }}>Decide.</span>
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto">
            Describe your decision. Our AI runs{" "}
            <span className="text-purple-400 font-semibold">10 distinct simulations</span> — from
            best-case breakthroughs to worst-case collapses — mapping the full emotional, financial,
            and social landscape of your choice.
          </p>
        </motion.div>

        {/* Main Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-2xl"
        >
          <form
            onSubmit={handleSubmit}
            className="glass-strong rounded-2xl p-8 space-y-6"
            style={{ boxShadow: "0 25px 60px rgba(0,0,0,0.4), 0 0 1px rgba(255,255,255,0.1) inset" }}
          >
            {/* Decision Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                Your Decision
              </label>
              <div className="relative">
                <textarea
                  value={decision}
                  onChange={handleDecisionChange}
                  placeholder="e.g. Should I quit my job to start a startup? Or move to a new country?"
                  maxLength={500}
                  rows={3}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-200"
                />
                <span className="absolute bottom-3 right-3 text-xs text-slate-600">
                  {charCount}/500
                </span>
              </div>
            </div>

            {/* Context Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Your Current Situation <span className="text-slate-600 normal-case tracking-normal">(optional but recommended)</span>
              </label>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="e.g. I have 6 months of savings, a supportive partner, and 5 years of industry experience. The startup idea is in edtech."
                maxLength={800}
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all duration-200"
              />
            </div>

            {/* Risk Tolerance Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Risk Tolerance
                </label>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full transition-all duration-300"
                  style={{
                    background: `${riskInfo.color}22`,
                    color: riskInfo.color,
                    border: `1px solid ${riskInfo.color}44`,
                  }}
                >
                  {riskTolerance}/10 — {riskInfo.label}
                </span>
              </div>
              <div className="relative">
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={riskTolerance}
                  onChange={(e) => setRiskTolerance(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #10b981, #f59e0b, #ef4444)`,
                    accentColor: riskInfo.color,
                  }}
                />
                <div className="flex justify-between text-xs text-slate-600 mt-1">
                  <span>Safe</span>
                  <span>Adventurous</span>
                </div>
              </div>
            </div>

            {/* Timeframe Selector */}
            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Simulation Timeframe
              </label>
              <div className="grid grid-cols-3 gap-3">
                {TIMEFRAMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeframe(t)}
                    className={`py-3 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                      timeframe === t
                        ? "bg-purple-600/30 border-purple-500/60 text-purple-300 glow-purple"
                        : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/8 hover:border-white/20"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Error Display */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-start gap-3 p-4 rounded-xl"
                  style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}
                >
                  <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
                  <p className="text-red-400 text-sm">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={!decision.trim() || isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full relative py-4 rounded-xl font-outfit font-bold text-base tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #6d28d9, #4f46e5)",
                boxShadow: "0 0 30px rgba(109, 40, 217, 0.4), 0 4px 15px rgba(0,0,0,0.3)",
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-white">
                <Zap size={18} className="group-hover:animate-pulse" />
                Run Simulation
              </span>
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
            </motion.button>

            <p className="text-center text-xs text-slate-600">
              Powered by GPT-4o · Results are AI-generated predictions, not professional advice.
            </p>
          </form>
        </motion.div>

        {/* Floating stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex gap-8 mt-12 text-center relative z-10"
        >
          {[
            { val: "10", label: "Parallel Timelines" },
            { val: "6", label: "Impact Dimensions" },
            { val: "GPT-4o", label: "AI Engine" },
          ].map(({ val, label }) => (
            <div key={label}>
              <div className="font-outfit text-2xl font-bold text-white">{val}</div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
}
