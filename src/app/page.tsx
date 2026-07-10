"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionTitle from "@/components/section-title";
import { benefits, testimonials } from "@/lib/data";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 pt-16">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&q=80&auto=format&fit=crop"
            alt="Woman doing fitness training"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(230,184,0,0.08)_0%,_transparent_70%)]" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl relative z-10 w-full py-20"
        >
          <span className="text-gold-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-4 block">
            Wellness Coach Jyoti
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Be a Happier,<br />
            <span className="text-gold-400">Healthier You</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 leading-relaxed px-2 sm:px-0 max-w-2xl mx-auto">
            Personalized fitness, nutrition, and wellness coaching designed to transform your life — at home or anywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
            <Link
              href="/contact"
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-gold-500 text-black font-bold rounded-full text-sm sm:text-base hover:bg-gold-400 transition-colors shadow-lg shadow-gold-500/20"
            >
              Book a Free Session
            </Link>
            <Link
              href="/programs"
              className="px-6 sm:px-8 py-3.5 sm:py-4 border border-white/20 text-white font-semibold rounded-full text-sm sm:text-base hover:border-gold-400 hover:text-gold-400 transition-colors backdrop-blur-sm"
            >
              View Programs
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            subtitle="Why Choose Us"
            title="Your Transformation Starts Here"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden hover:border-gold-500/40 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-40 overflow-hidden bg-zinc-800">
                  <img
                    src={b.image}
                    alt={b.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-3xl drop-shadow">
                    {b.icon}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">
                      {b.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-gradient-to-r from-gold-600 to-gold-400">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-black/80 text-base sm:text-lg mb-8 font-medium">
            Join hundreds of women who have transformed their health with Wellness Coach Jyoti.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-black text-gold-400 font-bold rounded-full text-base hover:bg-zinc-900 transition-colors shadow-xl shadow-black/20"
          >
            Get Started Today
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            subtitle="Success Stories"
            title="What Our Clients Say"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-zinc-900 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-gold-500/30 transition-colors"
              >
                <p className="text-gray-300 text-base italic leading-relaxed mb-6">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4 border-t border-white/10 pt-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border border-gold-400/50"
                  />
                  <div>
                    <p className="text-white font-semibold text-base">
                      {t.name}
                    </p>
                    <p className="text-gold-400 text-xs font-medium uppercase tracking-wider">
                      {t.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
