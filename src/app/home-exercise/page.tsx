"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "@/components/section-title";
import { exercises } from "@/lib/data";

const levels = ["All", "Beginner", "Intermediate", "Advanced"];

export default function HomeExercisePage() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered =
    filter === "All" ? exercises : exercises.filter((e) => e.level === filter);

  const handleFilterChange = (level: string) => {
    setFilter(level);
    setExpanded(null);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Home Workouts" title="No Gym? No Problem." />

        {/* Filter */}
        <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mb-10">
          {levels.map((l) => (
            <button
              key={l}
              onClick={() => handleFilterChange(l)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                filter === l
                  ? "bg-gold-500 text-black border-gold-500 shadow-md shadow-gold-500/20"
                  : "border-white/20 text-gray-300 hover:border-gold-500/40 hover:text-gold-400 bg-zinc-900/50"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((ex, i) => (
              <motion.div
                key={`${filter}-${ex.title}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="group bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden hover:border-gold-500/40 transition-all duration-300 flex flex-col"
              >
                {/* Semantically related image for the exercise */}
                <div
                  className="relative w-full h-44 overflow-hidden bg-zinc-800 cursor-pointer"
                  onClick={() =>
                    setExpanded(expanded === ex.title ? null : ex.title)
                  }
                >
                  <img
                    src={ex.image}
                    alt={ex.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/30 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-3xl select-none drop-shadow">
                    {ex.icon}
                  </span>
                  <span
                    className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-md border ${
                      ex.level === "Beginner"
                        ? "bg-green-950/80 text-green-400 border-green-500/30"
                        : ex.level === "Intermediate"
                        ? "bg-yellow-950/80 text-yellow-400 border-yellow-500/30"
                        : "bg-red-950/80 text-red-400 border-red-500/30"
                    }`}
                  >
                    {ex.level}
                  </span>
                </div>

                <div
                  className="p-5 cursor-pointer flex-1 flex flex-col justify-between"
                  onClick={() =>
                    setExpanded(expanded === ex.title ? null : ex.title)
                  }
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white font-semibold text-lg group-hover:text-gold-400 transition-colors">
                        {ex.title}
                      </h3>
                      <span className="text-gold-400 text-sm font-bold">
                        {expanded === ex.title ? "▲" : "▼"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-400 font-medium">
                      <span>⏱ {ex.duration}</span>
                      <span>💥 {ex.muscle}</span>
                    </div>
                  </div>
                </div>

                {expanded === ex.title && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="border-t border-white/10 px-5 pb-5 bg-zinc-950/50"
                  >
                    <p className="text-gold-400 text-xs font-semibold uppercase tracking-widest mt-4 mb-2">
                      How to do it
                    </p>
                    <ol className="list-decimal list-inside space-y-1.5">
                      {ex.steps.map((s, idx) => (
                        <li key={idx} className="text-gray-300 text-sm">
                          {s}
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </AnimatePresence>

        <p className="text-center text-gray-400 text-sm mt-10 font-medium">
          Click any exercise card or image to see step-by-step instructions.
        </p>
      </div>
    </div>
  );
}
