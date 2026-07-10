"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionTitle from "@/components/section-title";
import { programs, type Program } from "@/lib/data";

function ProgramCard({ p, index }: { p: Program; index: number }) {
  return (
    <motion.div
      key={p.title}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-gold-500/40 hover:shadow-[0_4px_32px_rgba(230,184,0,0.07)] transition-all duration-300"
    >
      {/* Image */}
      <div
        className="relative w-full overflow-hidden bg-zinc-800"
        style={{ aspectRatio: "16 / 9" }}
      >
        <img
          src={p.image}
          alt={p.alt}
          loading={index < 3 ? "eager" : "lazy"}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 via-zinc-900/20 to-transparent" />
        <span className="absolute bottom-3 left-4 text-3xl drop-shadow-md select-none">
          {p.icon}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <h3 className="text-white font-semibold text-xl mb-2 leading-snug">
          {p.title}
        </h3>

        <div className="flex gap-4 text-xs text-gray-400 mb-3 font-medium">
          <span>⏱&nbsp;{p.duration}</span>
          <span>📊&nbsp;{p.level}</span>
        </div>

        <p className="text-gray-300 text-sm leading-relaxed mb-5 flex-1">
          {p.desc}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {p.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 bg-zinc-800 border border-white/10 text-gray-300 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          href="/contact"
          className="block text-center py-3 border border-gold-500 text-gold-400 rounded-full text-sm font-semibold hover:bg-gold-500 hover:text-black transition-colors duration-200"
        >
          Enquire Now
        </Link>
      </div>
    </motion.div>
  );
}

export default function ProgramsPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          subtitle="Our Programs"
          title="Find Your Perfect Program"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p, i) => (
            <ProgramCard key={p.title} p={p} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 text-center bg-zinc-900 border border-white/10 rounded-2xl p-8 sm:p-12 shadow-lg"
        >
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
            Need a Custom Program?
          </h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto text-base">
            Every body is different. Get a personalized program built
            specifically for your goals, schedule, and fitness level.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-gold-500 text-black font-bold rounded-full hover:bg-gold-400 transition-colors shadow-lg shadow-gold-500/20"
          >
            Get Custom Plan
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
