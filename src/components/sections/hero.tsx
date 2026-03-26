"use client";

import { motion } from "framer-motion";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";

const stats = [
  { value: "$0", label: "Upfront Fees" },
  { value: "10+", label: "Years Experience" },
  { value: "4", label: "Texas Offices" },
  { value: "24/7", label: "Available" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Dark navy overlay */}
        <div className="absolute inset-0 bg-[rgba(13,27,62,0.72)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-site pt-32 pb-20">
        <motion.div
          className="max-w-5xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants}>
            <span className="inline-block text-gold text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-6">
              Houston Personal Injury Attorneys · Se Habla Español
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-bold leading-[1.05] tracking-tight mb-6"
          >
            <span className="block text-white text-[clamp(2.5rem,7vw,4.5rem)]">
              We Fight Until
            </span>
            <span className="block text-gold italic text-[clamp(2.5rem,7vw,4.5rem)]">
              You Win.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-cream/70 text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed"
          >
            Pacheco Couceiro Law Firm — now serving Houston, TX. Aggressive
            representation, zero fees unless we win.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <GoldButton href="/free-consultation" size="lg" showArrow>
              Get Free Consultation
            </GoldButton>
            <OutlineButton href="/practice-areas" size="lg">
              Our Practice Areas
            </OutlineButton>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 pt-8 border-t border-gold/20"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <span className="block text-gold text-3xl sm:text-4xl font-bold font-display">
                  {stat.value}
                </span>
                <span className="text-cream/60 text-sm">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-cream/30 flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-2.5 rounded-full bg-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
