"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Check,
  ArrowRight,
  Loader2,
  Shield,
} from "lucide-react";
import { FIRM, CASE_TYPES } from "@/lib/constants";

const formSchema = z.object({
  name: z.string().min(2, "Name required"),
  phone: z.string().min(10, "Phone required"),
  email: z.string().email().optional().or(z.literal("")),
  caseType: z.string().min(1, "Please select a case type"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function FreeConsultationContent() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const phoneNumber = FIRM.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${FIRM.whatsapp}`;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "free-consultation-page" }),
      });
      setIsSuccess(true);
      reset();
    } catch {
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy pt-24 pb-12">
      <div className="container-site">
        {/* Minimal Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <Link href="/" className="inline-block mb-8">
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded bg-gold flex items-center justify-center">
                <span className="font-display text-navy font-bold text-xl">
                  PC
                </span>
              </div>
              <span className="font-display text-white text-xl">
                Pacheco Couceiro
              </span>
            </div>
          </Link>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_400px] gap-12 items-start">
            {/* Left: CTA Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center lg:text-left"
            >
              {/* No Win No Fee Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/20 rounded-full mb-6">
                <Shield className="w-5 h-5 text-gold" />
                <span className="text-gold font-semibold text-sm uppercase tracking-wide">
                  {FIRM.noWinNoFee}
                </span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
                Get Your{" "}
                <span className="text-gold italic">Free Case Review</span>
              </h1>

              <p className="text-cream/70 text-lg md:text-xl leading-relaxed mb-8">
                Injured? We fight for maximum compensation. You pay nothing
                unless we win your case. Se habla español.
              </p>

              {/* Phone + WhatsApp */}
              <div className="space-y-4 mb-8">
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center justify-center lg:justify-start gap-3 text-gold hover:text-gold-light transition-colors"
                >
                  <Phone className="w-6 h-6" />
                  <span className="font-display text-2xl md:text-3xl font-bold">
                    {FIRM.phone}
                  </span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center lg:justify-start gap-3 text-cream/70 hover:text-cream transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Trust Points */}
              <ul className="space-y-3">
                {[
                  "100% Free Consultation",
                  "Available 24/7",
                  "Se Habla Español",
                  "No Upfront Costs",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center justify-center lg:justify-start gap-2 text-cream/60"
                  >
                    <Check className="w-5 h-5 text-gold" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl p-8 shadow-2xl border-t-4 border-gold"
            >
              <h2 className="font-display text-navy text-2xl mb-6 text-center">
                Tell Us What Happened
              </h2>

              {isSuccess ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-gold" />
                  </div>
                  <h3 className="font-display text-navy text-2xl mb-2">
                    We Got Your Request!
                  </h3>
                  <p className="text-navy/70 mb-4">
                    Expect a call within 5 minutes.
                  </p>
                  <Link
                    href="/"
                    className="text-gold hover:text-gold-dark transition-colors"
                  >
                    ← Return to Homepage
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <input
                      type="text"
                      {...register("name")}
                      placeholder="Full Name *"
                      className="w-full px-4 py-4 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy text-lg"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="tel"
                      {...register("phone")}
                      placeholder="Phone Number *"
                      className="w-full px-4 py-4 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy text-lg"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      {...register("email")}
                      placeholder="Email (optional)"
                      className="w-full px-4 py-4 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy text-lg"
                    />
                  </div>

                  <div>
                    <select
                      {...register("caseType")}
                      className="w-full px-4 py-4 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy text-lg bg-white"
                    >
                      <option value="">Type of Case *</option>
                      {CASE_TYPES.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    {errors.caseType && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.caseType.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <textarea
                      {...register("message")}
                      rows={3}
                      placeholder="Briefly describe what happened..."
                      className="w-full px-4 py-4 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gold hover:bg-gold-light text-navy font-bold py-4 rounded-lg transition-colors flex items-center justify-center gap-2 text-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Get My Free Case Review
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-navy/40">
                    By submitting, you agree to be contacted by our firm.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
