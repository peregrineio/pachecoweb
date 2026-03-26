"use client";

import { motion } from "framer-motion";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { FIRM } from "@/lib/constants";
import { Phone } from "lucide-react";

interface HeroProps {
  lang?: "en" | "es";
}

const content = {
  en: {
    eyebrow: "Houston Personal Injury Attorneys · Se Habla Español",
    headline1: "We Fight Until",
    headline2: "You Win.",
    subheadline: "Pacheco Couceiro Law Firm — now serving Houston, TX. Aggressive representation, zero fees unless we win.",
    ctaPrimary: "Get Free Consultation",
    ctaSecondary: "Our Practice Areas",
    ctaPrimaryHref: "/free-consultation",
    ctaSecondaryHref: "/practice-areas",
    stats: [
      { value: "$0", label: "Upfront Fees" },
      { value: "10+", label: "Years Experience" },
      { value: "4", label: "Texas Offices" },
      { value: "24/7", label: "Available" },
    ],
  },
  es: {
    eyebrow: "Abogados de Lesiones Personales en Houston · Hablamos Español",
    headline1: "Peleamos Hasta Que",
    headline2: "Usted Gane.",
    subheadline: "Pacheco Couceiro Law Firm — ahora sirviendo a Houston, TX. Representación agresiva, cero honorarios a menos que ganemos.",
    ctaPrimary: "Consulta Gratuita",
    ctaSecondary: "Nuestras Áreas de Práctica",
    ctaPrimaryHref: "#formulario",
    ctaSecondaryHref: "/practice-areas",
    stats: [
      { value: "$0", label: "Costos Iniciales" },
      { value: "10+", label: "Años de Experiencia" },
      { value: "4", label: "Oficinas en Texas" },
      { value: "24/7", label: "Disponible Siempre" },
    ],
  },
};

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

export function Hero({ lang = "en" }: HeroProps) {
  const t = content[lang];
  const phoneNumber = FIRM.phone.replace(/\D/g, "");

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
              {t.eyebrow}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-bold leading-[1.05] tracking-tight mb-6"
          >
            <span className="block text-white text-[clamp(2.5rem,7vw,4.5rem)]">
              {t.headline1}
            </span>
            <span className="block text-gold italic text-[clamp(2.5rem,7vw,4.5rem)]">
              {t.headline2}
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-cream/70 text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed"
          >
            {t.subheadline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            {lang === "es" ? (
              <>
                <GoldButton href={t.ctaPrimaryHref} size="lg" showArrow>
                  {t.ctaPrimary}
                </GoldButton>
                <a
                  href={`tel:${phoneNumber}`}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-cream/30 text-cream rounded-lg hover:bg-white/5 transition-colors font-semibold"
                >
                  <Phone className="w-5 h-5" />
                  Llamar: {FIRM.phone}
                </a>
              </>
            ) : (
              <>
                <GoldButton href={t.ctaPrimaryHref} size="lg" showArrow>
                  {t.ctaPrimary}
                </GoldButton>
                <OutlineButton href={t.ctaSecondaryHref} size="lg">
                  {t.ctaSecondary}
                </OutlineButton>
              </>
            )}
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 pt-8 border-t border-gold/20"
          >
            {t.stats.map((stat) => (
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
