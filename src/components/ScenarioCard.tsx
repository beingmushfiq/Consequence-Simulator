"use client";

import { motion } from "framer-motion";
import { Scenario } from "@/types/simulation";
import { TrendingUp, TrendingDown, Heart, DollarSign, Users, Sprout, Activity, Briefcase, Clock } from "lucide-react";

interface Props {
  scenario: Scenario;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}

const CATEGORY_STYLES = {
  "Best Case":  { cls: "badge-best",   glow: "rgba(16,185,129,0.15)",  border: "rgba(16,185,129,0.4)"  },
  "Worst Case": { cls: "badge-worst",  glow: "rgba(239,68,68,0.15)",   border: "rgba(239,68,68,0.4)"   },
  "Most Likely":{ cls: "badge-likely", glow: "rgba(139,92,246,0.15)",  border: "rgba(139,92,246,0.4)"  },
  "Wildcard":   { cls: "badge-wild",   glow: "rgba(245,158,11,0.15)",  border: "rgba(245,158,11,0.4)"  },
};

const IMPACT_META = [
  { key: "emotional",     label: "Emotional", Icon: Heart,       pos: "#10b981", neg: "#ef4444" },
  { key: "financial",     label: "Financial", Icon: DollarSign,  pos: "#06b6d4", neg: "#f97316" },
  { key: "health",        label: "Health",    Icon: Activity,    pos: "#22c55e", neg: "#dc2626" },
  { key: "career",        label: "Career",    Icon: Briefcase,   pos: "#3b82f6", neg: "#ea580c" },
  { key: "social",        label: "Social",    Icon: Users,       pos: "#a78bfa", neg: "#f43f5e" },
  { key: "future_growth", label: "Future",    Icon: Sprout,      pos: "#f59e0b", neg: "#6b7280" },
] as const;

function ImpactBar({ value, posColor, negColor }: { value: number; posColor: string; negColor: string }) {
  const isPos = value >= 0;
  const pct = (Math.abs(value) / 10) * 100;
  const color = isPos ? posColor : negColor;

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="h-full rounded-full"
          style={{ background: color, boxShadow: `0 0 4px ${color}` }}
        />
      </div>
      <span
        className="text-[10px] font-bold w-6 text-right tabular-nums drop-shadow-md"
        style={{ color }}
      >
        {value > 0 ? "+" : ""}{value}
      </span>
      {isPos ? (
        <TrendingUp size={10} style={{ color }} />
      ) : (
        <TrendingDown size={10} style={{ color }} />
      )}
    </div>
  );
}

export default function ScenarioCard({ scenario, index, isExpanded, onToggle }: Props) {
  const style = CATEGORY_STYLES[scenario.category];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      onClick={onToggle}
      className="relative rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden backdrop-blur-md"
      style={{
        background: isExpanded ? `linear-gradient(145deg, rgba(5,5,16,0.9), ${style.glow})` : "rgba(10,10,20,0.6)",
        border: `1px solid ${isExpanded ? style.border : "rgba(255,255,255,0.08)"}`,
        boxShadow: isExpanded
          ? `0 12px 40px ${style.glow}, 0 0 1px ${style.border} inset`
          : "0 4px 16px rgba(0,0,0,0.4)",
      }}
      whileHover={{ scale: 1.01, borderColor: "rgba(255,255,255,0.2)" }}
    >
      {/* Probability corner HUD element */}
      <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden pointer-events-none">
        <div
          className="absolute top-3 right-[-24px] text-center text-[10px] font-black tracking-widest uppercase"
          style={{
            width: "100px",
            transform: "rotate(45deg)",
            background: isExpanded ? style.border : "rgba(255,255,255,0.05)",
            color: isExpanded ? "#fff" : "rgba(255,255,255,0.4)",
            padding: "3px 0",
            boxShadow: isExpanded ? `0 0 10px ${style.border}` : "none",
            borderBottom: `1px solid ${style.border}`,
          }}
        >
          {scenario.probability}%
        </div>
      </div>

      <div className="p-5">
        {/* Header Area */}
        <div className="flex items-start gap-4 mb-4 pr-12">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-outfit text-sm font-black"
            style={{ 
                background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0))", 
                border: "1px solid rgba(255,255,255,0.2)",
                color: isExpanded ? "#fff" : "rgba(255,255,255,0.6)",
                boxShadow: isExpanded ? `0 0 15px ${style.glow}` : "none"
            }}
          >
            {(index + 1).toString().padStart(2, '0')}
          </div>
          <div className="flex-1 min-w-0 pt-0.5">
            <div className="flex items-center gap-2 mb-1.5">
              <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${style.cls}`}>
                {scenario.category}
              </span>
            </div>
            <h3 className="text-white font-bold text-lg leading-snug font-outfit drop-shadow-lg">
              {scenario.title}
            </h3>
          </div>
        </div>

        {/* 6-Axis Impact Matrix */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 mb-2 bg-black/20 rounded-xl p-3 border border-white/5">
          {IMPACT_META.map(({ key, label, Icon, pos, neg }) => (
            <div key={key} className="flex items-center gap-2">
              <Icon size={11} className="text-slate-500 shrink-0" />
              <span className="text-[10px] uppercase tracking-wider text-slate-500 w-16">{label}</span>
              <div className="flex-1">
                <ImpactBar
                  value={scenario.impact_scores[key]}
                  posColor={pos}
                  negColor={neg}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Expanded Description & Timeline */}
        <motion.div
          initial={false}
          animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          style={{ overflow: "hidden" }}
        >
          <div className="mt-4 pt-4 border-t border-white/10 space-y-4">
            <p className="text-slate-300 text-sm leading-relaxed">{scenario.description}</p>
            
            {/* Holographic Timeline */}
            <div className="relative pl-3 space-y-4 before:absolute before:inset-y-2 before:left-[11px] before:w-px before:bg-linear-to-b before:from-purple-500/50 before:to-transparent">
              {scenario.timeline_events?.map((event, i) => (
                <div key={i} className="relative pl-4">
                  <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-purple-400 border-2 border-slate-900 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Clock size={10} className="text-purple-400" />
                    <span className="text-[10px] font-bold text-purple-300 uppercase tracking-widest">{event.year}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{event.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Interactive toggle hint */}
        <div className="mt-4 flex justify-center opacity-40 hover:opacity-100 transition-opacity">
          <div className="w-12 h-1 rounded-full bg-white/20" />
        </div>
      </div>
    </motion.div>
  );
}
