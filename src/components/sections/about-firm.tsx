"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { GoldButton } from "@/components/ui/gold-button";

export function AboutFirm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-white">
      <div className="container-site">
        <div className="grid lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center">
          {/* Left Column - Quote & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          >
            <div className="border-l-4 border-gold pl-6 lg:pl-8">
              <blockquote className="font-display text-2xl md:text-3xl text-navy leading-snug mb-6">
                "We don&apos;t back down. We fight until you win — or you pay
                nothing."
              </blockquote>
              <cite className="text-gold font-semibold not-italic">
                — Marco Pacheco, Founding Partner
              </cite>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="bg-cream rounded-xl p-6">
                <span className="block text-gold text-4xl font-bold font-display mb-1">
                  10+
                </span>
                <span className="text-navy/70 text-sm">Years of Experience</span>
              </div>
              <div className="bg-cream rounded-xl p-6">
                <span className="block text-gold text-4xl font-bold font-display mb-1">
                  4
                </span>
                <span className="text-navy/70 text-sm">Offices Across Texas</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          >
            <SectionLabel variant="light">About Our Firm</SectionLabel>

            <Heading as="h2" className="text-navy text-3xl md:text-4xl mb-6">
              Aggressive Attorneys.{" "}
              <span className="text-gold italic">Real Results.</span>
            </Heading>

            <div className="space-y-4 text-navy/70 leading-relaxed mb-8">
              <p>
                Founded in 2016 by Attorney Marco Pacheco, our firm was built on
                a singular mission: provide aggressive, client-first legal
                representation to injury victims across Texas.
              </p>
              <p>
                With offices in Houston, Brownsville, San Antonio, and Monterrey,
                we bring bilingual expertise to every case. Our attorneys speak
                English, Spanish, French, and Italian — ensuring no client feels
                left behind.
              </p>
              <p>
                <strong className="text-navy">No Win, No Fee.</strong> You pay
                nothing unless we recover compensation for you. That&apos;s our
                promise.
              </p>
            </div>

            <GoldButton href="/attorneys" showArrow>
              Meet Our Attorneys
            </GoldButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
