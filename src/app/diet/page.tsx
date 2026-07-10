"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionTitle from "@/components/section-title";
import { dietPlans } from "@/lib/data";

const tips = [
  {
    icon: "💧",
    tip: "Drink 2–3 litres of water daily, especially before meals.",
  },
  {
    icon: "🕐",
    tip: "Eat every 3–4 hours to keep metabolism active.",
  },
  {
    icon: "🚫",
    tip: "Avoid processed foods, refined sugar, and excessive salt.",
  },
  {
    icon: "🌙",
    tip: "Have your last meal 2–3 hours before bedtime.",
  },
  {
    icon: "🥦",
    tip: "Fill half your plate with colorful vegetables at every meal.",
  },
  {
    icon: "🧘",
    tip: "Practice mindful eating — eat slowly and without distractions.",
  },
];

export default function DietPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Nutrition" title="Eat Right, Live Better" />

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 sm:mb-20">
          {dietPlans.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden hover:border-gold-500/40 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-zinc-800">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/20 to-transparent" />
                <span className="absolute bottom-3 left-4 text-3xl select-none">
                  {p.icon}
                </span>
                <span className="absolute top-3 right-3 text-xs px-3 py-1 bg-black/70 text-gold-400 rounded-full font-semibold backdrop-blur-sm border border-gold-400/30">
                  {p.goal}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-white font-semibold text-xl mb-2">
                    {p.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-5">
                    {p.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                  {p.foods.map((f) => (
                    <span
                      key={f}
                      className="text-xs px-3 py-1 bg-zinc-800 border border-white/10 text-gray-300 rounded-full font-medium"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tips */}
        <SectionTitle
          subtitle="Nutrition Tips"
          title="Simple Habits, Big Results"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {tips.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="flex items-start gap-4 bg-zinc-900 border border-white/10 rounded-xl p-5 hover:border-gold-500/20 transition-colors"
            >
              <span className="text-2xl select-none flex-shrink-0">
                {t.icon}
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">{t.tip}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-zinc-900 to-zinc-800 border border-white/10 rounded-2xl p-8 sm:p-12 shadow-lg">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
            Get Your Personalised Diet Plan
          </h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto text-base">
            Tailored to your body type, food preferences, and health goals for long-term sustainable success.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-gold-500 text-black font-bold rounded-full hover:bg-gold-400 transition-colors shadow-lg shadow-gold-500/20"
          >
            Request Diet Plan
          </Link>
        </div>
      </div>
    </div>
  );
}
