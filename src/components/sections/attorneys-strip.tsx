"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { GoldButton } from "@/components/ui/gold-button";
import { ATTORNEYS } from "@/lib/constants";

export function AttorneysStrip() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-navy">
      <div className="container-site">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <SectionLabel>Our Attorneys</SectionLabel>
          <Heading as="h2" className="text-white text-3xl md:text-4xl">
            The Team That{" "}
            <span className="text-gold italic">Stands Behind You</span>
          </Heading>
        </motion.div>

        {/* Attorney Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {ATTORNEYS.map((attorney, index) => (
            <motion.div
              key={attorney.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="group bg-white/[0.04] border border-gold/20 rounded-xl p-6 hover:border-gold/40 hover:bg-white/[0.06] transition-all"
            >
              {/* Initials Monogram */}
              <div className="w-20 h-20 rounded-full bg-gold/10 border-2 border-gold/30 flex items-center justify-center mb-6 mx-auto">
                <span className="font-display text-2xl text-gold font-bold">
                  {attorney.initials}
                </span>
              </div>

              {/* Name & Title */}
              <h3 className="font-display text-xl text-white text-center mb-1">
                {attorney.name}
              </h3>
              <p className="text-gold text-sm text-center mb-4">
                {attorney.title}
              </p>

              {/* Bar Badges */}
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {attorney.bar.map((bar) => (
                  <span
                    key={bar}
                    className="px-3 py-1 rounded-full bg-navy-section text-cream/70 text-xs"
                  >
                    {bar}
                  </span>
                ))}
              </div>

              {/* Language Tags */}
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {attorney.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-2 py-0.5 text-gold/70 text-xs border border-gold/20 rounded"
                  >
                    {lang}
                  </span>
                ))}
              </div>

              {/* Bio Excerpt */}
              <p className="text-cream/60 text-sm text-center leading-relaxed line-clamp-3 mb-4">
                {attorney.bio}
              </p>

              {/* Link */}
              <Link
                href="/attorneys"
                className="flex items-center justify-center gap-1 text-gold text-sm hover:text-gold-light transition-colors"
              >
                View Full Profile
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <GoldButton href="/attorneys" showArrow>
            Meet Our Full Team
          </GoldButton>
        </motion.div>
      </div>
    </section>
  );
}
