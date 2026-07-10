"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import SectionTitle from "@/components/section-title";

interface FormData {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    if (loading) return;
    setLoading(true);
    setError("");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: data.name.trim(),
            from_email: data.email.trim().toLowerCase(),
            phone: data.phone?.trim() || "Not provided",
            interest: data.interest || "Not specified",
            message: data.message.trim(),
          },
          publicKey
        );
      } else {
        // Fallback simulation for local/demo preview when env vars are not configured
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
      setSubmitted(true);
      reset();
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setError(
        "Something went wrong. Please try again or contact us directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          subtitle="Get In Touch"
          title="Let's Start Your Journey"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading text-2xl font-bold text-white mb-4">
              Book a Free Consultation
            </h3>
            <p className="text-gray-300 leading-relaxed mb-8">
              Fill out the form and I'll get back to you within 24 hours. Let's
              discuss your goals and find the perfect program for you.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: "📍",
                  label: "Location",
                  value: "India (Online & In-Person)",
                },
                { icon: "📧", label: "Email", value: "coach.jyoti@wellness.demo" },
                { icon: "⏰", label: "Response Time", value: "Within 24 hours" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-gray-300 text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 sm:mt-10 p-5 bg-zinc-900 border border-white/10 rounded-2xl">
              <p className="text-gold-400 text-sm font-semibold mb-3">
                What to expect:
              </p>
              <ul className="space-y-2.5">
                {[
                  "A free 20-minute consultation call",
                  "Assessment of your current fitness level",
                  "Personalized program recommendation",
                  "No commitment required",
                ].map((item) => (
                  <li
                    key={item}
                    className="text-gray-300 text-sm flex items-center gap-3"
                  >
                    <span className="text-gold-400 font-bold">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-900 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl"
          >
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="font-heading text-2xl font-bold text-white mb-2">
                  Message Sent!
                </h3>
                <p className="text-gray-400 mb-8 max-w-sm mx-auto">
                  Thank you for reaching out. I'll review your goals and be in
                  touch within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 border border-gold-500 text-gold-400 rounded-full text-sm font-semibold hover:bg-gold-500 hover:text-black transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
              >
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    {...register("name", {
                      required: "Name is required",
                      maxLength: { value: 100, message: "Name too long" },
                    })}
                    placeholder="Your full name"
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1" role="alert">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email",
                      },
                    })}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    {...register("phone", {
                      pattern: {
                        value: /^[+\d\s\-().]{7,20}$/,
                        message: "Enter a valid phone number",
                      },
                    })}
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-xs mt-1" role="alert">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">
                    Interested In
                  </label>
                  <select
                    {...register("interest")}
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-gold-500 transition-colors appearance-none"
                  >
                    <option value="">Select a program</option>
                    <option value="Women's Strength & Tone">
                      Women&apos;s Strength & Tone
                    </option>
                    <option value="Fat Loss Accelerator">
                      Fat Loss Accelerator
                    </option>
                    <option value="Yoga & Mindfulness">
                      Yoga & Mindfulness
                    </option>
                    <option value="Post-Pregnancy Fitness">
                      Post-Pregnancy Fitness
                    </option>
                    <option value="Diet Plan Only">Diet Plan Only</option>
                    <option value="Custom Program">Custom Program</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    {...register("message", {
                      required: "Please tell me about your goals",
                    })}
                    rows={4}
                    placeholder="Tell me about your fitness goals, current challenges, or any questions..."
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1" role="alert">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {error && <p className="text-red-400 text-sm">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-gold-500 text-black font-bold rounded-xl hover:bg-gold-400 transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-gold-500/10"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
