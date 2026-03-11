"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOADING_MESSAGES = [
  { text: "Initializing quantum probability engine...", icon: "⚛️" },
  { text: "Mapping causal decision trees...", icon: "🌐" },
  { text: "Simulating 6-axis outcome trajectories...", icon: "📈" },
  { text: "Charting 10 parallel timeline branches...", icon: "⏳" },
  { text: "Analyzing emotional & career impacts...", icon: "🧠" },
  { text: "Computing social & health ripple effects...", icon: "👥" },
  { text: "Calibrating multiverse probability weights...", icon: "⚖️" },
  { text: "Rendering your holographic dashboard...", icon: "✨" },
];

function BranchingTimeline() {
  return (
    <div className="relative w-72 h-40 flex items-center justify-center mb-6 pl-10 pt-4">
      {/* Root node (Catalyst) */}
      <motion.div
        className="absolute left-0 w-4 h-4 rounded-full bg-white z-10"
        style={{ boxShadow: "0 0 20px 4px rgba(255,255,255,0.8)" }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      {/* 10 Branches */}
      {Array.from({ length: 10 }).map((_, i) => {
        const spread = 80; // +/- 40 degrees spread
        const angle = (i - 4.5) * (spread / 9); // spread evenly
        const color = i < 2 ? "#10b981" : i > 7 ? "#ef4444" : i === 5 ? "#f59e0b" : "#8b5cf6";
        
        return (
          <motion.div
            key={i}
            className="absolute left-[8px] h-[2px]"
            style={{
              background: `linear-gradient(90deg, rgba(255,255,255,0.9), ${color}00)`,
              transformOrigin: "left center",
              rotate: angle,
            }}
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 140 + ((i * 11) % 1) * 40, opacity: 0.6 }}
            transition={{ duration: 1.5, delay: i * 0.15, ease: "easeOut" }}
          >
            {/* End node for each trajectory */}
            <motion.div
              className={`absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full`}
              style={{ background: color, boxShadow: `0 0 10px ${color}` }}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 1] }}
              transition={{ delay: 1.2 + i * 0.15, duration: 0.6 }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}

export default function SimulationLoader() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2500);

    const progInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) return prev;
        return prev + Math.random() * 2.5;
      });
    }, 200);

    return () => {
      clearInterval(msgInterval);
      clearInterval(progInterval);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center pointer-events-none"
      style={{ background: "rgba(5, 5, 20, 0.95)", backdropFilter: "blur(25px)" }}
    >
      <BranchingTimeline />

      <motion.h2
        className="font-outfit text-3xl font-black text-transparent bg-clip-text mb-3 tracking-wide"
        style={{ backgroundImage: "linear-gradient(90deg, #fff, #a78bfa)" }}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        DIVERGING TIMELINES
      </motion.h2>

      <div className="h-6 flex items-center mb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={msgIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-slate-400 text-sm font-medium tracking-wide"
          >
            <span className="text-base">{LOADING_MESSAGES[msgIndex].icon}</span>
            <span>{LOADING_MESSAGES[msgIndex].text}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="w-80 h-1.5 bg-white/10 rounded-full overflow-hidden mb-5 box-content border border-white/5">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)",
            width: `${progress}%`,
            boxShadow: "0 0 10px rgba(139,92,246,0.6)",
          }}
          transition={{ duration: 0.2 }}
        />
      </div>

      <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest border border-slate-700/50 px-3 py-1 bg-slate-900/50 rounded-md">
        Processed {Math.min(Math.floor(progress / 10), 10)} / 10 Futures
      </p>
    </motion.div>
  );
}
