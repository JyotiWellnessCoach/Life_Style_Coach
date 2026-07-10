"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  center?: boolean;
}

export default function SectionTitle({
  subtitle,
  title,
  center = true,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-10 sm:mb-12 ${center ? "text-center" : ""}`}
    >
      {subtitle && (
        <span className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-2 block">
          {subtitle}
        </span>
      )}
      <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
        {title}
      </h2>
      <div
        className={`mt-4 h-0.5 w-16 bg-gold-500 ${center ? "mx-auto" : ""}`}
      />
    </motion.div>
  );
}
